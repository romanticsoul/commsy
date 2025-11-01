"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@shared/ui/form";
import Form from "next/form";
import { Slider } from "@shared/ui/slider";
// import { cn } from "@shared/lib/utils";
import { Label } from "@shared/ui/label";
import { Input } from "@shared/ui/input";
// import { z } from "zod";

// const toxicitySchema = z.object({
//   toxicity: z.number(),
//   severeToxicity: z.number(),
//   identityAttack: z.number(),
//   insult: z.number(),
//   profanity: z.number(),
//   threat: z.number(),
// });
// type ToxicitySchema = z.infer<typeof toxicitySchema>;
//

export function ToxicityForm() {
  return (
    <Form action={(e) => console.log(e)} className="w-1/2">
      <div className="flex flex-col gap-2">
        <Label className="font-semibold">Toxicity</Label>
        <div className="flex gap-4 items-center">
          <Slider
            defaultValue={[50]}
            min={0}
            max={1}
            step={0.01}
            name="set"
            className="w-3/4 shrink-0"
          />
          <Input />
        </div>
        <p className="text-pretty text-muted-foreground text-sm">
          A rude, disrespectful, or unreasonable comment that is likely to make
          people leave a discussion.
        </p>
      </div>
      {/* <button type="submit">submit</button> */}
    </Form>
  );
}

// toxicity       Float
// severeToxicity Float
// identityAttack Float
// insult         Float
// profanity      Float
// threat         Float
