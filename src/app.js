import { Hono } from "hono";
import { serveStatic } from "hono/deno";
import { logger } from "hono/logger";
import { setCookie } from "hono/cookie";
const msgs = [];

const persistMsgs = (parsedMsg) =>{
  msgs.push(parsedMsg)
  return msgs.length
};

export const createApp = () => {
  const app = new Hono();
  app.use(logger())
  app.post("/msg", async (c) => {
    const { name, msg } = await c.req.json();
    console.log(name,msg);
    
    const msgCount = persistMsgs({ name, msg });
    return c.json({ack : true,msgCount})
  });

  app.get("/gMsgs" , (c) =>  c.json({msgs}))

  app.post("/create",async(c) => {
    const {name} = await c.req.json();
    console.log(name);
    setCookie(c,"name",name)
    return c.json({ack: true})
  })

  app.get("*",serveStatic({root:"public"}))

  return app
};
