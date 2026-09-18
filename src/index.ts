const CANONICAL_HOST = 'abq.builders';

interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    const isWww = host === `www.${CANONICAL_HOST}`;
    const isWorkersDev = host.endsWith('.workers.dev');

    if (isWww || isWorkersDev) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
