Q. The product manager asks for transactions to update automatically without a page refresh. Would you
use WebSockets, polling, or Server-Sent Events — and why?


For automatically updating transactions without refreshing the page, I would typically use Server-Sent Events (SSE).
Reason:
Transactions are mostly server → client updates, and the client doesn’t need to continuously send data back. SSE is designed exactly for this one-way real-time communication and is simpler and lighter than WebSockets.

Q. A senior engineer proposes adding Redux to this codebase. A colleague says it is unnecessary. Where
do you stand, and what would drive your decision?

would say Redux is not necessary right now because the application state is small and can be managed easily with React hooks like useState and useEffect. Adding Redux would introduce extra complexity and boilerplate.
However, if the application grows and we need shared state across many components, complex state logic, or better debugging, then Redux could be a good choice.


One more thing for this current project I am using mysql as I dont have install postgreSQL.

“I just created a Rails app. It might be better if I use an API-only app and also use scaffolds to generate the Transaction resource.”