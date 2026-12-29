// import type { z } from "zod";
// //import { supabase } from "../integrations/supabase/client";
// import { consultationSchema } from "./consultation-schema";

// export async function requestConsultation({
//   data,
// }: {
//   data: z.input<typeof consultationSchema>;
// }): Promise<{ ok: boolean }> {
//   const body = consultationSchema.parse(data);
//  //const { data: result, error } = await supabase.functions.invoke<{ ok: boolean }>(
//     "request-consultation",
//     { body },
//   );

//   if (error || !result) return { ok: false };
//   return result;
// }