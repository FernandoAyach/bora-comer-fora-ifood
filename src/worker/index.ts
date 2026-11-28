export default {
  fetch(request) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/saude") return Response.json({ status: "ok" });

    return Response.json({ erro: "rota_inexistente" }, { status: 404 });
  },
} satisfies ExportedHandler<Env>;
