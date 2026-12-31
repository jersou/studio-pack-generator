import { assertEquals } from "@std/assert";
import { getConvertImageArgs } from "./convert_image.ts";

Deno.test("getConvertImageArgs outputs a 320x240 image", () => {
  const args = getConvertImageArgs("in.jpg", "out.jpg");
  assertEquals(args[0], "in.jpg");
  assertEquals(args.at(-1), "out.jpg");
  assertEquals(args[args.indexOf("-resize") + 1], "320x240");
  // -extent sets the final size, Studio rejects anything other than 320x240
  assertEquals(args[args.indexOf("-extent") + 1], "320x240");
});
