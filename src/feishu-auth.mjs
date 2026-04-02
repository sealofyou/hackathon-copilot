export function resolveFeishuCredentials(env = process.env) {
  const appId = env.FEISHU_APP_ID?.trim() ?? "";
  const appSecret = env.FEISHU_APP_SECRET?.trim() ?? env.FEISHU_SECRET_KEY?.trim() ?? "";
  const baseUrl = env.FEISHU_BASE_URL?.trim() ?? "https://open.feishu.cn";

  if (!appId || !appSecret) {
    throw new Error("需要先设置 FEISHU_APP_ID 和 FEISHU_APP_SECRET 环境变量");
  }

  return {
    appId,
    appSecret,
    baseUrl
  };
}

export async function getTenantAccessToken({
  appId,
  appSecret,
  baseUrl,
  fetchImpl = fetch
}) {
  const response = await fetchImpl(`${baseUrl}/open-apis/auth/v3/tenant_access_token/internal`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify({
      app_id: appId,
      app_secret: appSecret
    })
  });

  const payload = await response.json();
  if (!response.ok || payload.code !== 0 || !payload.tenant_access_token) {
    throw new Error(
      `获取飞书 tenant_access_token 失败: status=${response.status} code=${payload.code ?? "unknown"} msg=${payload.msg ?? ""}`.trim()
    );
  }

  return payload.tenant_access_token;
}
