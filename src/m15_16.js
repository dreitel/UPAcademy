  PAGES.m15 = function () {
    return `<p class="eyebrow">Part E · Module 15</p><h1>1C in depth</h1>
      <div class="meta"><span><b>Time</b> about 80 min</span><span><b>Ends with</b> 14-question quiz</span></div>
      <p class="lead">Module 9 showed how to enter an order. This module goes deeper: the screens, client records, how to read our product codes, the door picker, works and cut codes, discounts, saving, posting and printing, the documents behind every order, what the icons mean, the reports, and how to fix the problems you'll meet.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Find your way around 1C and create a clean client record.</li>
        <li>Read any product code and find the right door in the picker.</li>
        <li>Add works and cuts with the right codes, where production will see them.</li>
        <li>Discount, save, post and print an invoice, and save it as a PDF.</li>
        <li>Name the documents behind an order and read its status icons.</li>
        <li>Solve the common 1C problems yourself.</li></ul></div>

      <h2>What 1C is</h2>
      <p>1C is our order and stock system. It runs in the browser, and every manager has their own login. Every order, reserve, payment, return and stock count lives there, and so does your bonus. If it isn't in 1C, it didn't happen.</p>
      <div class="rule"><strong>Your login is yours</strong><p>Never share it, and never work in someone else's session. Orders, bonuses and responsibility follow the user who created them.</p></div>

      <h2>The screens you'll use most</h2>
      <div class="tablewrap"><table><thead><tr><th>Screen</th><th>What it's for</th></tr></thead><tbody>
        <tr><td>Home page</td><td>Shortcuts, messages and your bonus block (click Refresh to update it).</td></tr>
        <tr><td>Sales list</td><td>All Sales documents: date, number, customer, amount, the Payment $ column, status and the delivery truck icon. Filter it to find any order.</td></tr>
        <tr><td>Sales document</td><td>One order. The <b>Main</b> tab holds the customer, contacts, partner, schema and addresses; <b>Goods</b> holds the items, works and prices; <b>Rooms' doors</b> fills itself from the goods.</td></tr>
        <tr><td>Clients</td><td>Customer records with phone, email and shipping address.</td></tr>
        <tr><td>Stock and Availability of Goods</td><td>The stock report, by warehouse (Module 9).</td></tr>
        <tr><td>Transit list</td><td>Orders sent to a showroom's (transit) warehouse for pick-up.</td></tr>
      </tbody></table></div>
      ${fact("blue", "The page and the item list each have their own scrollbar. If you can't find a field, scroll the other one. Close the Messages pop-up if it covers the bottom bar.")}

      <h2>Client records</h2>
      <ol class="steps">
        <li><b>Search first.</b> Look up the phone number and the name. A duplicate record splits the customer's history and balance.</li>
        <li><b>Full name.</b> First and last name, or the company name for a business.</li>
        <li><b>Phone with the country code:</b> +1 and then the number.</li>
        <li><b>Email,</b> so the customer gets delivery messages and invoices.</li>
        <li><b>Shipping address:</b> tick the Shipping address checkbox and enter the full address. Tax is worked out from it.</li>
        <li><b>Partner:</b> the showroom or dealer the customer belongs to. Your manager tells you which to use.</li>
      </ol>
      <div class="rule"><strong>Phone and email on the order</strong><p>A Sales document won't post without the phone and email on its Main tab. Leave <b>Don't send messages</b> unticked, so the customer gets the delivery texts and emails.</p></div>

      <h2>Reading a product code</h2>
      <p>Every item has a code that tells you exactly what it is. Learn the pattern once and you can read any line on an invoice or a stock report.</p>
      <div class="code"><strong>Example: D2166WS.N 914-2032</strong><p>D = door slab. 2166 = model. WS = finish (White Silk). .N = no pre-cut. 914-2032 = width and height in millimeters: 36 x 80 in.</p></div>
      <div class="tablewrap"><table><thead><tr><th>Part of the code</th><th>Examples</th></tr></thead><tbody>
        <tr><td>Finish</td><td>WS = White Silk · BEM = Painted White · GRN = Primed White · BLK = Matte Black</td></tr>
        <tr><td>After the dot</td><td>.N = no pre-cut · .U = pre-cut for a US handle · .LHI, .RHI, .RHO = pre-cut for that hand and swing</td></tr>
        <tr><td>"Pre-cut … + C1, C7"</td><td>A stock door that has already been cut. The codes after + are the works done on it.</td></tr>
        <tr><td>Set codes</td><td>ID, DD, PD, DP, BD-B, BD-S, DB-B, DB-S, BBB, DBD (Module 9)</td></tr>
      </tbody></table></div>
      <div class="tablewrap"><table><thead><tr><th>Millimeters</th><th>Inches</th><th>Millimeters</th><th>Inches</th></tr></thead><tbody>
        <tr><td class="num">457</td><td class="num">18</td><td class="num">2032</td><td class="num">80</td></tr>
        <tr><td class="num">610</td><td class="num">24</td><td class="num">2134</td><td class="num">84</td></tr>
        <tr><td class="num">711</td><td class="num">28</td><td class="num">2438</td><td class="num">96</td></tr>
        <tr><td class="num">762</td><td class="num">30</td><td></td><td></td></tr>
        <tr><td class="num">813</td><td class="num">32</td><td></td><td></td></tr>
        <tr><td class="num">914</td><td class="num">36</td><td></td><td></td></tr>
        <tr><td class="num">1067</td><td class="num">42</td><td></td><td></td></tr>
      </tbody></table></div>

      <h2>The door picker</h2>
      <ol class="steps">
        <li>On the Goods tab: <b>Select goods → Select DOOR</b>.</li>
        <li>Type in the <b>Model</b> field first. It's faster than scrolling the lists.</li>
        <li>Then narrow by color and type of door. Fill width and height only for a standard size.</li>
        <li>For a custom size, pick the next standard size up and add the cut-down work.</li>
        <li>The pop-up that says "Enter amount for whole set" wants the <b>price</b> of the set for that size and configuration, not a quantity. Use the price from the product page on unitedporte.us.</li>
        <li>Change a set's quantity in the <b>Qty</b> field in the bottom bar of the Goods tab.</li>
        <li>To reorder sets, use Options → Up or Down on the set's door row.</li>
      </ol>
      ${fact("orange", "A closet bypass door and a barn bypass door are different sets. If an order says bypass, check which: closet bypass (DBD) or barn bypass (BBB).")}

      <h2>Works and cut codes</h2>
      <p>Works are the cuts and precuts done on a door before it ships. Open them from the <b>gear icon</b> on the set's row. The works are grouped by letter; click the letter to filter.</p>
      <div class="tablewrap"><table><thead><tr><th>Code</th><th>Work</th></tr></thead><tbody>
        <tr><td><code>C2</code></td><td>Europe handle with magnetic lock, passage</td></tr>
        <tr><td><code>C3</code></td><td>Europe handle with magnetic lock, privacy or entry</td></tr>
        <tr><td><code>C7</code></td><td>Custom-size cut</td></tr>
        <tr><td><code>C17</code></td><td>Cut for magic (hidden) barn hardware</td></tr>
        <tr><td><code>C20</code></td><td>Cut for a rectangular pull</td></tr>
        <tr><td><code>V1</code></td><td>Check veneer. 1C won't post an invoice with model 5000 without it.</td></tr>
        <tr><td><code>ZRFS</code> / <code>ZLFS</code></td><td>Hidden barn: handle on the right front or left front of the sliding panel. Ask the customer if they didn't say.</td></tr>
      </tbody></table></div>
      <ul class="plain">
        <li>Each door has its own checkbox. On double doors, the first row is the <b>left</b> leaf and the second the <b>right</b>.</li>
        <li>Every double swing door needs the flush bolt cut, and the striker cut for the magnetic lock.</li>
        <li>On hidden barn sets the cut prices are already in the set price.</li>
        <li>Instructions for production go in the <b>works comments</b>, with the exact finished slab size. "Comments for print" are not seen by production.</li>
        <li>Changing a line's quantity does <b>not</b> copy the works to the new doors. Check the works after every quantity change.</li>
      </ul>

      <h2>Discounts and the shipping line</h2>
      <ol class="steps">
        <li>Select the door rows to discount.</li>
        <li><b>More actions → Prices and discounts → Discount for items and services.</b></li>
        <li>Type the discount, press Tab and wait for the percentage to update, then OK.</li>
        <li>Shipping is one line with quantity 1 (it starts at 0) and the total from the delivery table. It is never discounted.</li>
        <li>Lines worth a penny or less don't need a discount.</li>
      </ol>
      <p>Your discount limits and the approval code for going over them are in Module 9.</p>

      <h2>Saving, posting and printing</h2>
      <ol class="steps">
        <li><b>Save</b> often with the floppy-disk icon.</li>
        <li><b>Reserve:</b> choose the term in "Selecting reservation term", up to 15 days.</li>
        <li><b>Print → Invoice (old).</b> 1C asks to post the document first; click OK.</li>
        <li><b>Check the printout:</b> invoice number, items, discount, shipping and total.</li>
        <li><b>Save as PDF</b> from the print view with the floppy icon. The file goes to Downloads; rename it to the invoice number.</li>
        <li>Send it to the customer from Bitrix (Module 16).</li>
      </ol>
      ${fact("blue", "In the browser, a typed value sometimes doesn't stick in a 1C field. Press Tab after typing, and check the printout.")}

      <h2>Locked and copied invoices</h2>
      <ul class="plain">
        <li>Once an invoice is posted and sent for packing, it locks. Changes go through ${who("ops")}.</li>
        <li>To make a new invoice like an old one, select it in the Sales list and copy it (F9). Then remove what isn't needed: select a row and press Delete.</li>
        <li>If copied goods look blanked out or cancelled, use Select goods and clear the cancel marks.</li>
      </ul>

      <h2>The documents behind an order</h2>
      <div class="tablewrap"><table><thead><tr><th>Document</th><th>What it does</th><th>Who makes it</th></tr></thead><tbody>
        <tr><td>Sales document (invoice)</td><td>The order: customer, goods, works, prices, schema</td><td>You</td></tr>
        <tr><td>Transfer (movement)</td><td>Moves goods between warehouses or to a showroom</td><td>Warehouse and ops</td></tr>
        <tr><td>Realization</td><td>The sale: marks the goods as shipped or handed over</td><td>Warehouse, or you at a showroom pick-up (Realize order)</td></tr>
        <tr><td>Return</td><td>Goods coming back, made against the original order</td><td>You save it; the warehouse posts it</td></tr>
        <tr><td>Return movement</td><td>Goods coming back from a showroom</td><td>Warehouse and driver</td></tr>
        <tr><td>Service order</td><td>Installation or measurement, linked to its main invoice</td><td>You</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>No realization, no return</strong><p>A return needs the realization. If the return opens with an empty item list, the goods were never marked shipped. An order that was never picked up can't have a return.</p></div>

      <h2>Reading the status</h2>
      <div class="tablewrap"><table><thead><tr><th>You see</th><th>It means</th></tr></thead><tbody>
        <tr><td>Green check</td><td>The warehouse accepted the order. Accounting applies payments only after it.</td></tr>
        <tr><td>Grey truck icon</td><td>Not loaded yet</td></tr>
        <tr><td>Empty (white) truck icon</td><td>Delivered</td></tr>
        <tr><td>"Done" under Manufacture</td><td>The work on the doors is finished, even if the status still says in progress</td></tr>
        <tr><td>Payment $ column</td><td>How much has been paid on each invoice</td></tr>
        <tr><td>Invoice cancelled by itself</td><td>The reserve expired. Ask ops to restore it if the customer has paid.</td></tr>
      </tbody></table></div>

      <h2>When 1C fights back</h2>
      <div class="tablewrap"><table><thead><tr><th>Problem</th><th>Fix</th></tr></thead><tbody>
        <tr><td>Won't post</td><td>Check phone and email on the Main tab, required works (V1 on model 5000, gluing for door strips), and the main invoice on service orders.</td></tr>
        <tr><td>Won't save</td><td>Click the floppy icon. Still stuck? Log out, log in, and try again.</td></tr>
        <tr><td>Tax changed after payment</td><td>The schema or address was set late. Set both before taking payment; ask accounting to fix it.</td></tr>
        <tr><td>Swing direction won't stay on a double door</td><td>Select it again until it saves.</td></tr>
        <tr><td>Printout doesn't open</td><td>Click Print again.</td></tr>
        <tr><td>A wrong size shipped</td><td>Check the pick-list line, not just the title. They must match.</td></tr>
      </tbody></table></div>
      <p>Anything else: post in ${who("onec")} with the invoice number, your steps and a screenshot.</p>

      <h2>Hands-on tasks</h2>
      ${tasks("m15", [
        "Create a practice client record with +1 phone, email and shipping address.",
        "Read five product codes from a stock report aloud: model, finish, pre-cut and size in inches.",
        "Find a door in the picker using only the Model field.",
        "Add C3 and the striker cut to a practice double swing door, left and right rows.",
        "Discount the door rows on a practice invoice with Discount for items and services.",
        "Print an invoice, save it as a PDF and rename it to the invoice number.",
        "Find one delivered order and one not loaded yet by their truck icons."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "What does D2166WS.N 914-2032 tell you?", o: ["A handle", "Door 2166, White Silk, no pre-cut, 36 x 80 in.", "A frame 914 mm deep", "An exterior door"], a: 1, why: "D = door, model, finish code, .N = no pre-cut, size in millimeters." },
        { q: "What is 2134 mm in inches?", o: ["80", "84", "96", "72"], a: 1, why: "2032 = 80, 2134 = 84, 2438 = 96." },
        { q: "The picker asks to \"Enter amount for whole set\". What do you type?", o: ["The quantity", "The set price from the website", "The discount", "The order number"], a: 1, why: "It's a translation slip: it wants the set's price." },
        { q: "Where do cutting instructions for production go?", o: ["Comments for print", "The works comments", "The customer's email", "Nowhere"], a: 1, why: "Production does not see the comments for print." },
        { q: "You changed a set's quantity from 1 to 3. What must you check?", o: ["Nothing", "That the works are on all three doors", "The customer's name", "The tax"], a: 1, why: "Changing quantity does not copy the works." },
        { q: "On a double door, which leaf is the first works row?", o: ["The right", "The left", "Either", "The active one"], a: 1, why: "First row = left, second row = right." },
        { q: "An invoice with model 5000 won't post. What is missing?", o: ["The shipping line", "The Check veneer (V1) work", "A discount", "A second phone"], a: 1, why: "1C requires V1 on model 5000." },
        { q: "What does the grey truck icon mean?", o: ["Delivered", "Not loaded yet", "Cancelled", "Returned"], a: 1, why: "Grey = not loaded; empty or white = delivered." },
        { q: "What quantity goes on the shipping line?", o: ["0", "1, with the total from the delivery table", "One per door", "None"], a: 1, why: "Shipping is one line, quantity 1, never discounted." },
        { q: "A return opens with an empty item list. Why?", o: ["1C is broken", "The order has no realization", "The customer is wrong", "The discount is too high"], a: 1, why: "A return needs the realization." },
        { q: "How should a phone number be entered?", o: ["Any way", "With +1 and the number", "Without the area code", "Only the last 4 digits"], a: 1, why: "Always with the country code." },
        { q: "The invoice is posted and packed, and the customer wants a change. What now?", o: ["Edit it yourself", "Ask ops: posted invoices are locked", "Delete it", "Ignore it"], a: 1, why: "Changes to locked invoices go through ops." },
        { q: "What must be ticked when you create a client with an address?", o: ["Don't send messages", "Shipping address", "Exhibition", "Nothing"], a: 1, why: "Tax and delivery come from the shipping address." },
        { q: "An order says bypass. What do you check?", o: ["Nothing", "Whether it's a closet bypass or a barn bypass", "The color only", "The tax"], a: 1, why: "Closet bypass (DBD) and barn bypass (BBB) are different sets." }
      ])}
      ${completeBox("m15")}${pager("m15")}`;
  };

  PAGES.m16 = function () {
    return `<p class="eyebrow">Part E · Module 16</p><h1>Bitrix CRM</h1>
      <div class="meta"><span><b>Time</b> about 60 min</span><span><b>Ends with</b> 12-question quiz</span></div>
      <p class="lead">Bitrix is where every customer conversation lives: leads, deals, calls, emails, tasks and the team messenger. This module shows how to work a lead into a sale, keep the deal card complete, handle tasks and task chats, and run a clean pipeline every day.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Tell a lead, a contact, a company and a deal apart.</li>
        <li>Work a new lead within 24 hours and turn it into a deal.</li>
        <li>Keep a deal card complete: source, value, products, next step.</li>
        <li>Complete tasks from the activity feed and clear your task chats.</li>
        <li>Run the daily and weekly Bitrix routine.</li></ul></div>

      <h2>What Bitrix is for</h2>
      <div class="tablewrap"><table><thead><tr><th>Part of Bitrix</th><th>What we use it for</th></tr></thead><tbody>
        <tr><td>CRM</td><td>Leads, contacts, companies and deals: every customer and every sale in progress</td></tr>
        <tr><td>Activity feed</td><td>Calls, emails, comments and tasks on each deal, in time order</td></tr>
        <tr><td>Tasks</td><td>Reminders and assignments with deadlines, some created automatically</td></tr>
        <tr><td>Messenger</td><td>Team chat, task chats and notifications</td></tr>
        <tr><td>Email</td><td>Customer email sent from the deal, so the history stays together</td></tr>
      </tbody></table></div>
      <p>1C holds the orders and money; Bitrix holds the conversation. When follow-up invoices are linked to the main order in 1C, Bitrix shows the whole job in one place (Module 9).</p>

      <h2>Leads, contacts, companies and deals</h2>
      <div class="tablewrap"><table><thead><tr><th>Record</th><th>What it is</th><th>Example</th></tr></thead><tbody>
        <tr><td>Lead</td><td>A new enquiry nobody has qualified yet</td><td>A website form asking about pocket doors</td></tr>
        <tr><td>Contact</td><td>A person</td><td>The homeowner, with phone and email</td></tr>
        <tr><td>Company</td><td>A business, for trade accounts and dealers</td><td>A builder or a design studio</td></tr>
        <tr><td>Deal</td><td>A sale you are working on, with a value and a stage</td><td>"12 interior doors, 2-story renovation"</td></tr>
      </tbody></table></div>

      <h2>Where leads come from</h2>
      <ul class="plain">
        <li><b>Website:</b> quote requests, chat and forms arrive as leads automatically.</li>
        <li><b>Phone:</b> calls come in through the phone system and are logged in Bitrix. Some calls are first answered by the automated front desk and transferred.</li>
        <li><b>Email:</b> messages to the sales inbox.</li>
        <li><b>Showroom visits:</b> enter walk-in customers yourself, before they leave if you can.</li>
        <li><b>Dealers and trade partners:</b> orders and enquiries from dealers.</li>
      </ul>

      <h2>Working a lead</h2>
      <ol class="steps">
        <li><b>Within 24 hours,</b> contact the customer by the channel they used.</li>
        <li><b>Qualify</b> with the first-contact questions (Module 7): project, rooms, sizes, timeline, budget, installation.</li>
        <li><b>Search</b> for an existing contact or company before creating one.</li>
        <li><b>Convert</b> the lead to a deal when there is a real project.</li>
        <li><b>Fill the deal card</b> (below) and set the next step as a task with a deadline.</li>
        <li><b>Close the lead as junk</b> if it is spam or not a customer, with the reason.</li>
      </ol>

      <h2>The deal card</h2>
      <div class="tablewrap"><table><thead><tr><th>Field</th><th>What to enter</th></tr></thead><tbody>
        <tr><td>Title</td><td>Short and searchable: product and project</td></tr>
        <tr><td>Stage</td><td>Where the deal really is now. Move it as it moves.</td></tr>
        <tr><td>Value</td><td>The quote total. Managers plan from it.</td></tr>
        <tr><td>Contact and company</td><td>Linked, never typed into the title</td></tr>
        <tr><td>Responsible</td><td>You, or the manager who owns the customer</td></tr>
        <tr><td>Source</td><td>Where the customer came from. It's in the <b>More</b> section of the About Deal panel.</td></tr>
        <tr><td>Order numbers</td><td>The 1C invoice numbers, once invoiced</td></tr>
      </tbody></table></div>
      ${fact("orange", "Empty Source fields create work: the system assigns a task asking you to fill it in. For dealer orders the source is Dealer.")}

      <h2>The activity feed</h2>
      <ul class="plain">
        <li>Every call, email and comment shows on the right of the deal, in time order.</li>
        <li>Add a comment after every conversation that isn't already logged: what was agreed and what's next.</li>
        <li>Tasks appear in the feed with their deadline. Tick the checkbox next to a task to complete it, and check that it shows Completed.</li>
        <li>Recurring reminders create a new task each time. Complete the one whose deadline matches.</li>
      </ul>

      <h2>Tasks and task chats</h2>
      <ol class="steps">
        <li>Open the messenger and the <b>Task chats</b> tab. Each task has its own chat.</li>
        <li>A chat that says "almost overdue" or "overdue", or one just created by the automation, still needs action.</li>
        <li>Open the chat, follow the link to the deal, and do what the task asks.</li>
        <li>Complete the task in the deal's activity feed.</li>
        <li>Back in Task chats, right-click the finished chat and choose <b>Hide</b>, so only open work stays in your list.</li>
      </ol>

      <h2>Email from Bitrix</h2>
      <ul class="plain">
        <li>Send quotes, invoices and follow-ups from the deal, not from your personal inbox. The whole history stays with the customer, even if you're away.</li>
        <li>Attach the invoice PDF saved from 1C (Module 15).</li>
        <li>Use a clear subject: product, project and invoice number.</li>
      </ul>

      <h2>The messenger</h2>
      <ul class="plain">
        <li>The sales team chat runs in the Bitrix messenger.</li>
        <li>For a quick question to a specific person, use the contact list in Module 1.</li>
        <li>Put order details in the 1C comment as well as the chat. Chats scroll away; the order record stays.</li>
      </ul>

      <h2>The rules</h2>
      <div class="tablewrap"><table><thead><tr><th>Rule</th><th>Why</th></tr></thead><tbody>
        <tr><td>Act on every lead within 24 hours</td><td>A lead goes cold fast.</td></tr>
        <tr><td>Every deal has a value and a next step</td><td>A deal without one is forgotten.</td></tr>
        <tr><td>Review deals older than 30 days</td><td>Call, then move it forward or close it.</td></tr>
        <tr><td>Nothing sits for 60 days</td><td>Old open deals hide the real pipeline.</td></tr>
        <tr><td>Won when paid and delivered</td><td>Won deals measure real sales.</td></tr>
        <tr><td>Lost with a specific reason</td><td>Price, timing, chose another option, no reply, out of stock: reasons show what to fix.</td></tr>
      </tbody></table></div>

      <h2>Your Bitrix routine</h2>
      <div class="tablewrap"><table><thead><tr><th>When</th><th>Do this</th></tr></thead><tbody>
        <tr><td>Start of day</td><td>New leads, tasks due today, overdue tasks, task chats</td></tr>
        <tr><td>After each call or visit</td><td>Log it, update the stage, set the next task</td></tr>
        <tr><td>End of day</td><td>Every deal you touched has a next step; hide finished task chats</td></tr>
        <tr><td>Once a week</td><td>Deals older than 30 days: call, move or close. Ask a happy customer for a review.</td></tr>
      </tbody></table></div>

      <h2>What would you do?</h2>
      <p>Think of your answer first, then open each one.</p>
      <div class="cases">
        <details><summary>A website lead came in Friday evening.</summary><p>Contact them first thing Monday at the latest, within 24 hours of your next working day, and log the call.</p></details>
        <details><summary>A task asks you to specify the deal source, and Source is already filled.</summary><p>Leave the source as it is, and just complete the task in the activity feed.</p></details>
        <details><summary>A customer emailed you directly instead of through Bitrix.</summary><p>Reply from the deal in Bitrix so the conversation is saved, and link the customer's contact.</p></details>
        <details><summary>A deal from 45 days ago has had no reply.</summary><p>Call once more. If there's still nothing, close it as lost with the reason "no reply".</p></details>
        <details><summary>A contractor you've sold to before sends a new project.</summary><p>Open a new deal under their existing company, not a new contact.</p></details>
      </div>

      <h2>Hands-on tasks</h2>
      ${tasks("m16", [
        "Find your open leads and contact any older than 24 hours.",
        "Convert one lead into a deal and fill every field on the deal card.",
        "Fill in the Source of one deal in the More section.",
        "Complete a task from the activity feed and hide its task chat.",
        "Send a quote from a deal with the PDF attached.",
        "Review your deals older than 30 days and move or close each one."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "What is a lead?", o: ["A paid order", "A new enquiry nobody has qualified yet", "A dealer", "A delivered deal"], a: 1, why: "A lead becomes a deal once there's a real project." },
        { q: "How soon must you act on a new lead?", o: ["Within 24 hours", "Within a week", "Within a month", "When convenient"], a: 0, why: "Leads go cold fast." },
        { q: "Where is the Source field on a deal?", o: ["In the title", "In the More section of the About Deal panel", "In 1C", "In the messenger"], a: 1, why: "Scroll the About Deal panel to More." },
        { q: "A dealer order has no source. What do you set?", o: ["Website", "Dealer", "Phone", "Leave it empty"], a: 1, why: "Dealer orders take the source Dealer." },
        { q: "How do you complete a task on a deal?", o: ["Delete the deal", "Tick its checkbox in the activity feed", "Reply in Telegram", "Close the browser"], a: 1, why: "Then check that it shows Completed." },
        { q: "After completing a task, what do you do with its task chat?", o: ["Leave it", "Right-click it and choose Hide", "Delete the deal", "Forward it"], a: 1, why: "Your Task chats list then shows only open work." },
        { q: "Why send customer email from Bitrix?", o: ["It's faster", "The history stays with the customer", "It's required by law", "It hides prices"], a: 1, why: "Anyone covering for you sees the whole conversation." },
        { q: "When is a deal marked won?", o: ["When the quote is sent", "When it's paid and delivered", "When the customer calls", "Never"], a: 1, why: "Won deals measure real sales." },
        { q: "A deal is 35 days old with no progress. What do you do?", o: ["Nothing", "Call, then move it forward or close it", "Delete it", "Give a discount"], a: 1, why: "Review deals older than 30 days." },
        { q: "What must every lost deal have?", o: ["A discount", "A specific reason", "A new contact", "A photo"], a: 1, why: "Reasons show what to fix." },
        { q: "A returning contractor sends a new project. Where does it go?", o: ["A new contact", "A new deal under their existing company", "The old closed deal", "Telegram only"], a: 1, why: "Keep one company record with all its deals." },
        { q: "Where do order details go besides the chat?", o: ["Nowhere", "The 1C comment", "A sticky note", "Your phone"], a: 1, why: "Chats scroll away; the order record stays." }
      ])}
      ${completeBox("m16")}${pager("m16")}`;
  };
