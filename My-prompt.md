I want you to create a presentation using Remotion. The presentation is about demystifying the AI Agents terms, we are going through the terms one by one, but in an order where they make sense on how the AI Agent system evolved. I want to be able to click to move between scenes (slides). Use simple motion graphics to explain the interactions, follow the general guidance in each slide. I want the fonts and colours to be accessibility friendly for visually challenged people.

Don't put a lot of text in the slides, very short bullet points if necessary. 
Use simple sample for the slides of input, output, context, system prompt...etc.

Create a plan in a markdown file for me before you execute, I want you to execute each slide at a time then give me the chance to verify. Mark the tasks that are done by done.

# slide 1: Model
- black box
- demonstraint the tokens concept, and that the model is simple and just accepts input and output and produces output.
- Models are undeterministic 

# slide 2: Context
- Explain a little about the concept of a Context Window, how it can be filled up, and how some Models will behave weird when the context grows too large.

# slide 3: Harness
- Harness early on was just a way to relay the messages back and forth between the Model and the user, focus on that only.
- To get the best answer, the Harness has to send not only the User message, but also the previous history

# slide 4: System Prompt
To govern the Model, the Harness has a built-in System Prompt to make sure that the Model is more accurate in its answers and steers it to avoid answering things that are not related. Show an example of a System Prompt.

# slide 5: Instructions
Instruction files (Markdown) are introduced to enhance the user experience, if there is a common propmt that is sent over and over again, with slight changes, then it goes into Instruction files.

# slide 6: RAG
The RAG pattern was introduced to enrich the model with content beyond its reach, like articles on SharePoint. This was not driven by the Model, but by the Harness, every time. 

# slide 7: Tools
Tools (which used to be called Function calls), is a way to invoke functions within the Harness, like "get_weather". Then it evolved into calling any external resources like shell commands.

# slide 8: MCP
Was a way to add 3rd party tools (mostly through API calls and HTTP) that also requires authentication.

# slide 9: Session

# slide 10: Agents
- Agents is the combination of all of the above, defined through some sort of packages, tools, prompt files, and role definition.
- Agent's can invoke each other, each with their own context window.

# slide 11: Agent Loop

# slide 12 Hosted Harness:



