"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { ApiError, registerUser } from "@/lib/api";

type RegisterForm = {
  username: string;
  password: string;
  confirmPassword: string;
};

type RegisterErrors = Partial<Record<keyof RegisterForm, string>>;

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<RegisterForm>({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");
    setSuccessMessage("");

    const nextErrors: RegisterErrors = {};

    if (!form.username.trim()) {
      nextErrors.username = "用户名不能为空";
    }

    if (!form.password) {
      nextErrors.password = "密码不能为空";
    } else if (form.password.length < 6) {
      nextErrors.password = "密码长度至少 6 位";
    }

    if (!form.confirmPassword) {
      nextErrors.confirmPassword = "确认密码不能为空";
    } else if (form.password && form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "两次密码必须一致";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await registerUser({
        username: form.username.trim(),
        password: form.password,
      });
      setSuccessMessage("注册成功，即将跳转到登录页");
      window.setTimeout(() => router.push("/login"), 800);
    } catch (error) {
      setServerMessage(error instanceof ApiError ? error.message : "注册失败，请稍后重试");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-950 sm:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-7xl overflow-hidden rounded-lg bg-white shadow-2xl shadow-slate-900/10 sm:min-h-[calc(100vh-3rem)] lg:grid-cols-[1.02fr_0.98fr]">
        <AuthHero />

        <section className="relative flex min-h-[calc(100vh-2rem)] items-center justify-center px-5 py-10 sm:px-8 lg:min-h-full">
          <LanguageSwitch />

          <Card className="w-full max-w-[430px] !border-0 !bg-transparent !shadow-none">
            <CardHeader className="px-0 pb-8">
              <CardTitle className="text-4xl font-semibold text-slate-950">创建账号</CardTitle>
              <CardDescription className="pt-1 text-base text-slate-500">
                注册 OpenIntel Collector 本地管理账号
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0">
              <div className="mb-8 grid grid-cols-2 border-b border-slate-200 text-center text-base">
                <Link href="/login" className="pb-4 text-slate-700 hover:text-slate-950">
                  登录
                </Link>
                <Link href="/register" className="border-b-2 border-blue-600 pb-4 font-semibold text-blue-600">
                  注册
                </Link>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="space-y-2">
                  <Label htmlFor="username">用户名</Label>
                  <div className="relative">
                    <UserIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                    <Input
                      id="username"
                      name="username"
                      autoComplete="username"
                      placeholder="请输入用户名"
                      value={form.username}
                      className="pl-12"
                      aria-invalid={Boolean(errors.username)}
                      aria-describedby={errors.username ? "username-error" : undefined}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, username: event.target.value }))
                      }
                    />
                  </div>
                  {errors.username ? <p id="username-error" className="text-sm text-red-600">{errors.username}</p> : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">密码</Label>
                  <PasswordInput
                    id="password"
                    name="password"
                    autoComplete="new-password"
                    placeholder="请输入密码"
                    value={form.password}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, password: event.target.value }))
                    }
                  />
                  {errors.password ? <p id="password-error" className="text-sm text-red-600">{errors.password}</p> : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">确认密码</Label>
                  <PasswordInput
                    id="confirmPassword"
                    name="confirmPassword"
                    autoComplete="new-password"
                    placeholder="请再次输入密码"
                    value={form.confirmPassword}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, confirmPassword: event.target.value }))
                    }
                  />
                  {errors.confirmPassword ? (
                    <p id="confirm-password-error" className="text-sm text-red-600">
                      {errors.confirmPassword}
                    </p>
                  ) : null}
                </div>

                {serverMessage ? (
                  <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
                    {serverMessage}
                  </div>
                ) : null}

                {successMessage ? (
                  <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700" role="status">
                    {successMessage}
                  </div>
                ) : null}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 w-full bg-blue-600 text-base shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "注册中..." : "注册"}
                </Button>

                <p className="text-center text-sm text-slate-500">
                  已有账号？{" "}
                  <Link href="/login" className="font-medium text-blue-600 underline-offset-4 hover:underline">
                    返回登录
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>

          <p className="absolute bottom-8 text-center text-sm text-slate-500">
            © 2024 OpenIntel Collector. 保留所有权利。
          </p>
        </section>
      </div>
    </main>
  );
}

function AuthHero() {
  return (
    <section className="relative hidden overflow-hidden bg-[#031a3a] px-12 py-14 text-white lg:block">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(37,99,235,0.22),transparent_30%),linear-gradient(180deg,rgba(1,13,31,0.08),rgba(4,24,55,0.96))]" />
      <div className="absolute inset-x-0 top-28 h-80 opacity-30 [background-image:radial-gradient(rgba(59,130,246,0.72)_1px,transparent_1px)] [background-size:8px_8px] [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.42),transparent_34%),linear-gradient(180deg,transparent,rgba(2,20,47,0.98))]" />
      <div className="relative z-10 flex h-full min-h-[760px] flex-col">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-[18px] bg-blue-600 shadow-lg shadow-blue-500/30">
            <ShieldIcon className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold leading-tight">OpenIntel Collector</h1>
            <p className="mt-2 text-xl tracking-[0.18em] text-slate-200">开源情报采集系统</p>
          </div>
        </div>

        <div className="mt-40 max-w-xl">
          <h2 className="text-3xl font-semibold leading-tight">多源采集 · 智能分析 · 洞察先机</h2>
          <p className="mt-6 text-xl leading-9 text-slate-200">
            创建本地账号，开始配置公开信息源、采集任务与内容素材库。
          </p>
        </div>
      </div>
    </section>
  );
}

function LanguageSwitch() {
  return (
    <div className="absolute right-8 top-7 flex items-center gap-2 text-sm text-slate-700">
      <GlobeIcon className="h-4 w-4" />
      <span>简体中文</span>
      <ChevronDownIcon className="h-4 w-4" />
    </div>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>;
}

function GlobeIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15 15 0 0 1 0 20" /><path d="M12 2a15 15 0 0 0 0 20" /></svg>;
}

function ShieldIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 4 6v6c0 5.25 3.4 8.8 8 10 4.6-1.2 8-4.75 8-10V6l-8-4Zm0 4.2 4.6 2.3V12c0 3.1-1.65 5.35-4.6 6.55V6.2Z" /></svg>;
}

function UserIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 21a7 7 0 0 0-14 0" /><circle cx="12" cy="7" r="4" /></svg>;
}
