export const config = {
    matcher: '/(.*)',
};

export default async function middleware(request: Request): Promise<Response> {
    const authorization = request.headers.get('authorization');

    if (authorization) {
        const [scheme, credentials] = authorization.split(' ');
        if (scheme === 'Basic' && credentials) {
            const decoded = atob(credentials);
            const [user, password] = decoded.split(':');

            // 環境変数から認証情報を取得（デフォルト: demo/demo）
            const validUser = process.env.BASIC_AUTH_USER || 'demo';
            const validPassword = process.env.BASIC_AUTH_PASSWORD || 'demo';

            if (user === validUser && password === validPassword) {
                // 認証成功 - リクエストを続行
                return fetch(request);
            }
        }
    }

    // 認証失敗 - 401を返す
    return new Response('Authentication Required', {
        status: 401,
        headers: {
            'WWW-Authenticate': 'Basic realm="Secure Area"',
        },
    });
}
