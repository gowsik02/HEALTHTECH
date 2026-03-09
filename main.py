import openai
openai.api_key = "sk-AdfvF87c9TyqF9UqacUCT3B1bkFJbAEJ8ZeepiDsBkwubgg1"
def chat_with_gpt(prompt):
response openai.ChatCompletion.create(
model "gpt-3.5-turbo",
messages=[{"role": "user", "content": prompt}]
)
return response.choices[0].message.content.strip()
_name == "__main__": if
while True:
user_input input("You: ")
if user_input.lower() in ["quit", "exit", "bye"]:
break
chat_with_gpt(user_input) response
print("Chatbot:)