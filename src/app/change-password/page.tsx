import { KeyRound } from "lucide-react";
import { redirect } from "next/navigation";
import { AlertBox, Button } from "@/components/ui";
import { AuthField, AuthHeading, AuthLayout } from "@/components/auth-layout";
import { getCurrentSession } from "@/lib/current-session";

type ChangePasswordPageProps = {
  searchParams?: Promise<{ error?: string }>;
};

export default async function ChangePasswordPage({
  searchParams,
}: ChangePasswordPageProps) {
  const [session, params] = await Promise.all([
    getCurrentSession(),
    searchParams,
  ]);

  if (!session) {
    redirect("/login?next=/change-password");
  }

  if (!session.mustChangePassword) {
    redirect("/");
  }

  return (
    <AuthLayout
      eyebrow="Đổi mật khẩu"
      title="Tạo mật khẩu mới cho tài khoản"
      description="Bạn đang dùng mật khẩu tạm do quản trị viên cấp. Hãy đổi sang mật khẩu riêng trước khi tiếp tục sử dụng hệ thống."
    >
      <AuthHeading
        label="Bảo mật"
        title="Đổi mật khẩu bắt buộc"
        description="Mật khẩu mới cần tối thiểu 8 ký tự. Sau khi đổi thành công, bạn có thể sử dụng tài khoản bình thường."
      />

      {params?.error ? (
        <div className="mb-4">
          <AlertBox tone="danger">
            Mật khẩu xác nhận không khớp hoặc chưa đủ 8 ký tự.
          </AlertBox>
        </div>
      ) : null}

      <form action="/api/auth/change-password" method="post" className="space-y-4">
        <AuthField
          label="Mật khẩu mới"
          name="password"
          type="password"
          placeholder="Tối thiểu 8 ký tự"
          autoComplete="new-password"
        />
        <AuthField
          label="Xác nhận mật khẩu mới"
          name="confirmPassword"
          type="password"
          placeholder="Nhập lại mật khẩu mới"
          autoComplete="new-password"
        />
        <Button type="submit" className="w-full">
          <KeyRound className="h-4 w-4" />
          Lưu mật khẩu mới
        </Button>
      </form>

      <form action="/api/auth/logout" method="post" className="mt-3">
        <Button type="submit" variant="secondary" className="w-full">
          Đăng xuất
        </Button>
      </form>
    </AuthLayout>
  );
}
