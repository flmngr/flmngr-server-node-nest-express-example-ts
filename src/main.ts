import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { bindFlmngr } from "@edsdk/flmngr-server-node-nest-express";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  bindFlmngr({
    app: app,
    urlFileManager: "/flmngr",
    urlFiles: "/files/",
    dirFiles: "./files"
  });

  let HOST = '127.0.0.1';
  let PORT = 3000;
  await app.listen(PORT, HOST);

  // Server started successfully
  console.log("Nest server with Flmngr started")
  console.log("Set this URL as the File Manager URL in your Dashboard (File manager → Storage): http://" + HOST + ":" + PORT + "/flmngr");
  console.log("and this one as the Files URL: http://" + HOST + ":" + PORT + "/files/");
  console.log("Live demo: http://" + HOST + ":" + PORT + "");
}
bootstrap();
