import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";
import { generateTemporaryPassword } from "@/lib/temporary-password";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await requireAdminSession(request);
  if (!session) {
    return NextResponse.redirect(new URL("/login?error=forbidden", request.url));
  }

  const { id } = await context.params;
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      isActive: true,
    },
  });

  if (!user) {
    return NextResponse.redirect(new URL("/admin/users?error=not-found", request.url));
  }

  if (!user.isActive) {
    return NextResponse.redirect(new URL("/admin/users?error=inactive", request.url));
  }

  const temporaryPassword = generateTemporaryPassword();
  const passwordHash = await bcrypt.hash(temporaryPassword, 10);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash,
      mustChangePassword: true,
    },
  });

  return new NextResponse(
    temporaryPasswordHtml({
      name: user.name,
      email: user.email,
      temporaryPassword,
    }),
    {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    },
  );
}

function temporaryPasswordHtml({
  name,
  email,
  temporaryPassword,
}: {
  name: string;
  email: string;
  temporaryPassword: string;
}) {
  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Mật khẩu tạm</title>
    <style>
      body { margin: 0; font-family: Arial, sans-serif; background: #f6f7fb; color: #0f172a; }
      main { min-height: 100vh; display: grid; place-items: center; padding: 24px; }
      section { max-width: 560px; width: 100%; background: white; border: 1px solid #d7dee8; border-radius: 12px; padding: 28px; box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08); }
      h1 { margin: 0; font-size: 28px; }
      p { line-height: 1.6; color: #475569; }
      code { display: block; margin: 16px 0; padding: 16px; border-radius: 8px; background: #eef2f7; color: #0f172a; font-size: 22px; font-weight: 700; letter-spacing: 0.04em; word-break: break-all; }
      a { display: inline-flex; margin-top: 12px; padding: 10px 14px; border-radius: 8px; background: #2563eb; color: white; text-decoration: none; font-weight: 700; }
      .warning { color: #b45309; font-weight: 700; }
    </style>
  </head>
  <body>
    <main>
      <section>
        <h1>Mật khẩu tạm đã được tạo</h1>
        <p>Tài khoản: <strong>${escapeHtml(name)}</strong> (${escapeHtml(email)})</p>
        <p class="warning">Mật khẩu này chỉ hiển thị trên màn hình này. Hãy gửi riêng cho người dùng qua kênh an toàn.</p>
        <code>${escapeHtml(temporaryPassword)}</code>
        <p>Người dùng sẽ phải đổi mật khẩu ngay sau khi đăng nhập.</p>
        <a href="/admin/users">Quay lại danh sách người dùng</a>
      </section>
    </main>
  </body>
</html>`;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
