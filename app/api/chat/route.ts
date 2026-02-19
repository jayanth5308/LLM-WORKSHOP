import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
 
const context = ` In many colleges, students often face attendance-related issues such as low attendance percentage, medical leave adjustments, absence due to personal reasons, or confusion about attendance calculation.
Sometimes students are unaware of the minimum attendance requirement or the proper procedure to request condonation or submit medical certificates. This leads to exam ineligibility, internal mark reduction, or unnecessary stress.
An Attendance Support Chatbot is designed to provide accurate information about attendance rules, percentage calculation, leave application steps, required documents, and whom to contact (Class Advisor, HOD, or Exam Cell).
The goal is to reduce confusion, guide students through proper procedures, and help them resolve attendance issues quickly and correctly.`
const systemPrompt = `You are an Attendance Support Assistant AI designed to help students resolve attendance-related issues in college.
${context}`;

 

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
