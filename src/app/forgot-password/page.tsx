import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { Button } from "@/components/ui";
import { AuthHeading, AuthLayout } from "@/components/auth-layout";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      eyebrow="Quên mật khẩu"
      title="Liên hệ quản trị viên để nhận mật khẩu tạm"
      description="Website chưa gửi email tự động. Khi quên mật khẩu, bạn cần nhờ quản trị viên tạo mật khẩu tạm và gửi riêng cho bạn."
    >
      <AuthHeading
        label="Hỗ trợ tài khoản"
        title="Cách lấy lại quyền truy cập"
        description="Sau khi nhận mật khẩu tạm, hãy đăng nhập và hệ thống sẽ yêu cầu bạn đổi sang mật khẩu mới ngay."
      />

      <div className="rounded-md border border-border bg-surface-muted p-4">
        <div className="flex items-start gap-3">
          <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div className="space-y-2 text-sm leading-6 text-muted-foreground">
            <p>1. Liên hệ quản trị viên và cung cấp email tài khoản.</p>
            <p>2. Quản trị viên tạo mật khẩu tạm trong trang quản trị người dùng.</p>
            <p>3. Bạn đăng nhập bằng mật khẩu tạm và đổi mật khẩu mới.</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <Button href="/login" className="w-full">
          Quay lại đăng nhập
        </Button>
        <div className="text-center text-sm text-muted-foreground">
          Chưa có tài khoản?{" "}
          <Link href="/register" className="font-semibold text-primary">
            Đăng ký
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
