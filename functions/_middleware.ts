interface Env {
  ACCESS_PASSWORD?: string;
  COOKIE_SECRET?: string;
}

const COOKIE_NAME = 'kis_album_auth';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function parseCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

function renderLockHtml(hasError: boolean): string {
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>2026 KIS 졸업앨범 인수인계서 · 잠금</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: #F5F5F7;
      color: #1D1D1F;
      font-family: -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Pretendard', 'Malgun Gothic', sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      width: 100%;
      max-width: 420px;
      background: #FFFFFF;
      border-radius: 24px;
      padding: 40px 32px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
      text-align: center;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 52px;
      height: 52px;
      border-radius: 16px;
      background: #F5F5F7;
      margin-bottom: 20px;
      font-size: 24px;
    }
    h1 {
      margin: 0 0 8px;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 1.3;
    }
    .sub {
      margin: 0 0 28px;
      font-size: 15px;
      color: #6E6E73;
      line-height: 1.5;
    }
    input[type="password"] {
      width: 100%;
      padding: 14px 16px;
      border-radius: 12px;
      border: 1px solid rgba(0, 0, 0, 0.14);
      background: #FAFAFC;
      font-size: 16px;
      outline: none;
      margin-bottom: 12px;
      transition: border-color 150ms ease, background 150ms ease;
    }
    input[type="password"]:focus {
      border-color: #0071E3;
      background: #FFFFFF;
      box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.2);
    }
    button {
      width: 100%;
      padding: 14px 20px;
      border: none;
      border-radius: 980px;
      background: #0071E3;
      color: #FFFFFF;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: background 150ms ease;
    }
    button:hover { background: #0077ED; }
    .err {
      margin: 0 0 14px;
      padding: 10px 12px;
      border-radius: 10px;
      background: #FEF2F2;
      color: #D70015;
      font-size: 13px;
      font-weight: 500;
    }
    .foot {
      margin-top: 24px;
      font-size: 12px;
      color: #86868B;
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge" aria-hidden="true">📘</div>
    <h1>2026 KIS 졸업앨범 인수인계서.</h1>
    <p class="sub">2026학년도 졸업앨범 제작 과정과 자료를 정리한 인수인계 사이트입니다.<br />전달받은 비밀번호를 입력해 주세요.</p>
    ${hasError ? '<p class="err" role="alert">비밀번호가 일치하지 않습니다. 다시 확인해 주세요.</p>' : ''}
    <form method="POST" action="/__auth/login">
      <input type="password" name="password" placeholder="비밀번호 입력" autocomplete="current-password" required autofocus />
      <button type="submit">인수인계서 열기</button>
    </form>
    <p class="foot">호치민시한국국제학교(KIS) 교직원 전용 · 검색엔진 차단</p>
  </main>
</body>
</html>`;
}

export const onRequest = async (context: {
  request: Request;
  env: Env;
  next: () => Promise<Response>;
}): Promise<Response> => {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const password = env.ACCESS_PASSWORD;

  // 환경변수 ACCESS_PASSWORD 미설정 시(로컬 개발 등) 잠금 안내 대신 안전 통과 또는 경고
  if (!password) {
    const res = await next();
    const h = new Headers(res.headers);
    h.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }

  const expectedToken = await sha256Hex(`${password}::${env.COOKIE_SECRET ?? 'kis-2026-album-gift'}`);

  // Logout endpoint
  if (url.pathname === '/__auth/logout' && request.method === 'POST') {
    return new Response(null, {
      status: 302,
      headers: {
        Location: '/',
        'Set-Cookie': `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  // Login endpoint
  if (url.pathname === '/__auth/login' && request.method === 'POST') {
    const form = await request.formData();
    const input = String(form.get('password') ?? '');
    if (input === password) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: '/',
          'Set-Cookie': `${COOKIE_NAME}=${expectedToken}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}`,
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }
    return new Response(renderLockHtml(true), {
      status: 401,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  // Allow robots.txt without auth so crawlers immediately see Disallow: /
  if (url.pathname === '/robots.txt') {
    return next();
  }

  // Check cookie for every page, JS bundle, and /templates/* download
  const cookieToken = parseCookie(request.headers.get('Cookie'), COOKIE_NAME);
  if (cookieToken !== expectedToken) {
    return new Response(renderLockHtml(false), {
      status: 401,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const response = await next();
  const headers = new Headers(response.headers);
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
