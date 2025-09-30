export function parseProxyString(proxyString?: string): {
  host?: string;
  port?: string;
  username?: string;
  password?: string;
  args: string[];
} {
  if (!proxyString) {
    return { args: [] };
  }

  const parts = proxyString.split(":");
  if (parts.length < 2) {
    return { args: [] };
  }

  const host = parts[0];
  const port = parts[1];
  let username = "";
  let password = "";

  if (parts.length === 4) {
    username = parts[2];
    password = parts[3];
  }

  const args = [`--proxy-server=${host}:${port}`];

  if (username && password) {
    args.push(`--proxy-auth=${username}:${password}`);
  }

  return { host, port, username, password, args };
}
