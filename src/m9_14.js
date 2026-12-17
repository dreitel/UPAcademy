  PAGES.m9 = function () {
    return `<p class="eyebrow">Part C · Module 9</p><h1>Order entry in 1C</h1>
      <div class="meta"><span><b>Time</b> about 80 min</span><span><b>Ends with</b> 13-question quiz</span></div>
      <p class="lead">How to turn an order into a correct invoice in 1C: the fields, the product set, options, cuts, shipping, discounts, reserves, stock, linked orders and printing, plus the mistakes that ship wrong doors.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Create a sales invoice with the right customer, numbers and schema.</li>
        <li>Add a product set, add-ons and cuts.</li>
        <li>Add shipping and the dealer discount correctly.</li>
        <li>Reserve, save and print the invoice, and keep the reserve alive.</li>
        <li>Read stock across warehouses and add options with the modification master.</li>
        <li>Link installation and follow-up orders to the main invoice.</li>
        <li>Avoid the entry mistakes that send the wrong door.</li></ul></div>

      <h2>Before you open 1C</h2>
      <p>From the order email or your notes, collect:</p>
      <ul class="plain">
        <li>Customer full name, <b>phone number</b>, delivery address and state.</li>
        <li>Dealer name and order number, if it is a dealer order.</li>
        <li>Product SKU, width, and any custom height or width.</li>
        <li>Add-ons such as soft close, handles and locks.</li>
        <li>The retail price on unitedporte.us for the set and add-ons, so you can check the invoice total at the end.</li>
        <li>For every door: size, opening type, swing, finish, handle and lock function. Confirm these with the customer in writing before you start.</li>
      </ul>
      <div class="rule"><strong>Client cards</strong><p>Search for the customer before you create a new card; duplicate cards cause wrong balances and lost history. A new card always gets the customer's <b>full first and last name</b>, never one name.</p></div>

      <h2>Step by step</h2>
      <ol class="steps">
        <li><b>Create.</b> Go to Sales → SALES → Create.</li>
        <li><b>Header.</b> Customer (search, or create new); incoming number (dealer prefix + order number, for example MCD1549); sales schema; shipping address; ship-by date.</li>
        <li><b>Product.</b> Select goods → search the SKU → double-click. The SET row appears with its sub-items. Check the panel count matches the number of slabs.</li>
        <li><b>Add-ons.</b> Use "Add into set" on the SET row. On every double bypass, soft close quantity is 2, one per side.</li>
        <li><b>Cuts.</b> Click the gear on the SET row and fill the cut type and "Cut to" sizes for each panel.</li>
        <li><b>Shipping.</b> "Add free item/serv." → SHIPPING, quantity 1, price by state and door type. No discount on this line.</li>
        <li><b>Dealer discount.</b> Prices and discounts → Apply max discounts. Cut lines need the discount entered by hand.</li>
        <li><b>Check.</b> The set total must equal the website retail total.</li>
        <li><b>Reserve.</b> Click <b>Reserve</b> and choose the term in "Selecting reservation term", up to 15 days. Without it, posting reserves the goods for only one day (see Reserves below).</li>
        <li><b>Save and print.</b> Print → Invoice(old). Answer Yes to save, OK to the tax recalculation, OK to post. Save the PDF named with the invoice number.</li>
      </ol>

      <h2>Sales schema</h2>
      <div class="tablewrap"><table><thead><tr><th>Use</th><th>For</th></tr></thead><tbody>
        <tr><td>Our delivery</td><td>A customer, or a dealer's showroom</td></tr>
        <tr><td>Movement</td><td>Only for United Porte's own showrooms</td></tr>
        <tr><td>Exhibition</td><td>Never for a customer order</td></tr>
      </tbody></table></div>
      <p>In the Sales document these appear as schema options that combine the warehouse and the delivery method:</p>
      <div class="tablewrap"><table><thead><tr><th>Schema option</th><th>When to use it</th></tr></thead><tbody>
        <tr><td>Hook / Pick-up, Hook / Our delivery, Hook / Delivery service (and the same three for Main)</td><td>A customer order shipped from, or collected at, that warehouse. Hook is Bayonne; Main is Staten Island.</td></tr>
        <tr><td>Hook → Showroom, Main → Showroom</td><td>Moving goods to a showroom for display. Not linked to any customer order.</td></tr>
        <tr><td>Hook → Transit / Pick-up, Main → Transit / Pick-up</td><td>A customer order the customer collects at a showroom.</td></tr>
        <tr><td>Hook → Select a warehouse / Pick-up (and Main)</td><td>The customer asks us to move the goods to a specific location to collect them there.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Showroom pick-up orders</strong><p>An order the customer will collect at a showroom must have the delivery type <b>Pick-up</b> and the showroom warehouse with <b>(transit)</b> in its name. The manager who hands the goods over creates the sale with <b>Realize order</b> (it needs the transfer to exist first); 1C marks it Shipped with that day's date.</p></div>

      <h2>Cuts</h2>
      <div class="tablewrap"><table><thead><tr><th>Door</th><th>Height cut</th><th>Width cut</th></tr></thead><tbody>
        <tr><td>Standard solid door</td><td><code>B1</code> bottom only</td><td><code>B5</code> one side</td></tr>
        <tr><td>Glass or mirror in the middle (for example the 1299 series)</td><td><code>B2</code> top and bottom</td><td><code>B6</code> both sides</td></tr>
      </tbody></table></div>
      <ul class="plain">
        <li>The custom size fee goes into the cut line prices, never as a separate item. Example: $75 per slab, split across the height and width cut lines.</li>
        <li>Enter the <b>exact finished slab size</b> for every panel. Never the opening size.</li>
        <li>Cutting instructions go in the <b>works comments</b>. "Comments for print" are not seen by production.</li>
        <li>Write a comment for <b>each</b> door. A single checkbox cuts only one door.</li>
        <li>Changing a line's quantity does <b>not</b> copy the works to the new doors. Re-check them.</li>
        <li>If a door's size changes, change the frame and trim sizes too.</li>
        <li>Bypass doors: write "cut round pull on ONE side only" in the warehouse notes, or the pull is cut on both faces.</li>
      </ul>
      ${fact("orange", "Three slips have shipped wrong doors before: the opening size written instead of the slab size, a cut typed in the print comments, and a quantity changed without re-checking the works.")}

      <h2>Handles and locks on the invoice</h2>
      <ul class="plain">
        <li><code>CYL</code> and <code>WC</code> items are only the cover and cylinder. Add the magnetic lock and striker as separate lines.</li>
        <li>If you add a handle without a lock function, the door arrives as passage and will not lock.</li>
        <li>Work codes: <code>C2</code> = Europe handle with magnetic lock, passage. <code>C3</code> = Europe handle with magnetic lock, privacy or entry.</li>
        <li>The cylinder cut must be on <b>every</b> door that needs it, not just the first.</li>
        <li>Double doors: works row 1 is the left leaf, row 2 the right. Add 2 flush bolts.</li>
      </ul>

      <h2>Adding options with the modification master</h2>
      <p>On a door set, <b>Add option</b> opens a list of options that fit that door type, grouped by kind (hinges, handles, locks and so on). The <b>In stock</b> column shows what is free to use.</p>
      <div class="tablewrap"><table><thead><tr><th>Code in the set name</th><th>Door type</th></tr></thead><tbody>
        <tr><td><code>ID</code> / <code>DD</code></td><td>Swing door / double swing doors</td></tr>
        <tr><td><code>PD</code> / <code>DP</code></td><td>Pocket door / double pocket door</td></tr>
        <tr><td><code>BD-B</code> / <code>BD-S</code></td><td>Barn door with black / silver hardware</td></tr>
        <tr><td><code>DB-B</code> / <code>DB-S</code></td><td>Double barn doors with black / silver hardware</td></tr>
        <tr><td><code>BBB</code></td><td>Bypass barn doors</td></tr>
        <tr><td><code>DBD</code></td><td>Bypass closet doors</td></tr>
      </tbody></table></div>
      <ul class="plain">
        <li>Double-click an option to select it, and double-click it again in the selected list to remove it. <b>Move into document</b> adds the selection.</li>
        <li>Some options require a linked option. A Europe privacy handle, for example, asks you to pick the magnetic lock cylinder in the right color. A new window opens until nothing more is required.</li>
        <li>Door strips need a gluing service. 1C adds "Gluing of aluminum strips" automatically: the small-door version for doors under 2134 mm (84 in.), the big-door version above. It warns you if the service is missing.</li>
      </ul>

      <h2>Discounts in the Sales document</h2>
      <ul class="plain">
        <li>Each product group has a maximum discount set by management: interior doors, exterior doors, door hardware, kitchens, bathroom furniture and faucets.</li>
        <li><b>Show max discounts</b> shows today's limits. <b>Apply Max Discounts</b> applies them to every line, and you can then lower any line by hand.</li>
        <li>You can give less than the maximum, never more. For more, choose More Actions → <b>Inquire Exceeding Max Discount</b>. Management approves it and an SMS code unlocks the higher discount.</li>
      </ul>

      <h2>Reserves</h2>
      <ul class="plain">
        <li>Posting in Estimate status reserves only what is free at that moment. The rest of the order goes into "demand" until stock arrives.</li>
        <li>The automatic reserve from posting lasts <b>one day</b>. If there is no payment and no sale that day, it is cancelled at the end of the day. Posted Monday afternoon, it is gone by Wednesday morning.</li>
        <li>To hold stock longer while the customer decides, click <b>Reserve</b> and choose a term, up to <b>15 days</b>.</li>
        <li>A payment during that day keeps the reserve.</li>
        <li>Lost it? Use the re-reserve button, then <b>Post and close</b>. The new reserve also lasts one day.</li>
        <li>Picking goods for an invoice, you can see which orders hold the reserve. If a customer is waiting and the other order is not paid, agree with that order's manager to release it.</li>
      </ul>
      ${fact("orange", "A reserve protects the stock, not the date. Containers and production queues still move, so the lead time stays an estimate.")}

      <h2>Reading stock</h2>
      <div class="tablewrap"><table><thead><tr><th>Column</th><th>Meaning</th></tr></thead><tbody>
        <tr><td>HOOK</td><td>Hook warehouse, Bayonne NJ</td></tr>
        <tr><td>H51</td><td>Hook 51 warehouse, next to Hook</td></tr>
        <tr><td>CA</td><td>California warehouse</td></tr>
        <tr><td>MAIN</td><td>Main warehouse, Staten Island (shown for kitchens and vanities)</td></tr>
        <tr><td>Resrv</td><td>Already reserved for other orders</td></tr>
        <tr><td>Waiting</td><td>Date and quantity of the next incoming shipment</td></tr>
      </tbody></table></div>
      <p>To see several warehouses at once: Warehouse and Delivery → <b>Stock and Availability of Goods</b> → Setting → Advanced View. Tick Warehouse, choose "In List Group", then pick the warehouses. 1C remembers the choice.</p>
      <div class="rule"><strong>Confirm before you promise</strong><p>Stock counts are sometimes wrong. On the last unit of anything, or a big order, ask ${who("ops")} to confirm the item is physically there before you give a date.</p></div>

      <h2>Linking orders to the main invoice</h2>
      <ul class="plain">
        <li><b>Installation orders:</b> under the Shipping zone field, set the main invoice. Choose <b>This invoice</b> if the items and the installation are on the same order, or pick the order that holds the items.</li>
        <li><b>Follow-up orders</b> for the same job (a replacement, extra items) must point to the <b>first</b> invoice of the job as their main order, never to another follow-up. This keeps the whole job together in Bitrix.</li>
      </ul>

      <h2>Services: report them when they're done</h2>
      <p>When a measurement, installation or other service is completed, tell ${who("ops")} so the service is shipped in 1C. Until then, 1C shows that we owe the customer the service, and tax may not be collected correctly. Check your open service orders every week.</p>

      <h2>Mistakes to avoid</h2>
      <div class="tablewrap"><table><thead><tr><th>Problem</th><th>How to avoid it</th></tr></thead><tbody>
        <tr><td>Blank rows appear</td><td>Click the Price or discount column, never the Goods column, when editing.</td></tr>
        <tr><td>Tax changes after charging</td><td>Set the shipping method and the full address before you charge.</td></tr>
        <tr><td>No delivery text messages</td><td>Never finish an invoice without a phone number. Email notices go only if the email field is filled.</td></tr>
        <tr><td>Can't change a posted invoice</td><td>Once posted or sent for packing it is locked. Ask ops for changes; a new fulfilment needs a new invoice.</td></tr>
        <tr><td>Reserve disappeared</td><td>The automatic reserve lasts one day without payment. Re-reserve with a term of up to 15 days, or take the payment.</td></tr>
        <tr><td>Swing direction keeps asking on double doors</td><td>Select it again until it saves, and report it in the 1C chat.</td></tr>
        <tr><td>1C won't save a new invoice and asks for a number</td><td>Close 1C, log in again and create the invoice again; numbering is automatic.</td></tr>
        <tr><td>Changes in the Rooms' doors tab don't save</td><td>That tab fills itself. Only the room name and comments can be typed there.</td></tr>
        <tr><td>Can't post a return</td><td>Only the warehouse posts a return once the goods arrive. Just save it.</td></tr>
        <tr><td>Custom item not in 1C</td><td>Enter a similar stock door, describe the real item in the comments, and set the correct price.</td></tr>
        <tr><td>"Division by zero" error</td><td>Click OK; it is harmless.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Write everything in 1C</strong><p>Every special request, cut, color and promise goes into the 1C comment. Ops handles hundreds of orders and cannot remember what was agreed in a chat.</p></div>
      ${fact("blue", "A green check on the invoice means the warehouse accepted what is on it. Accounting will not apply a payment until that check is there.")}

      <h2>Getting help with 1C</h2>
      <p>Post in ${who("onec")} with the invoice number, the exact steps you took, and a screenshot or short video of the error. "It doesn't work" can't be fixed; the steps can.</p>

      <h2>Why clean invoices matter to you</h2>
      <ul class="plain">
        <li>Manager bonuses come only from 1C data, on <b>fully closed</b> orders: no underpayment or overpayment, however small.</li>
        <li>The bonus is 1% of products sold (without shipping and tax) and 3% of installation services. A return reverses it.</li>
        <li>Check that you are the responsible manager on orders created for your customers by the office. Your current bonus is on the 1C home page; click Refresh to update it.</li>
      </ul>

<h2>Invoice numbers to know</h2>
      <ul class="plain">
        <li>Website orders and showroom invoices each have their own number series. Dealer orders start with the dealer's prefix.</li>
        <li>For questions about a cut or precut, quote the internal 1C order number, not only the invoice number. Production files work by it.</li>
        <li>Write the invoice number on everything: emails, payment links, chats with ops and accounting.</li>
      </ul>
      <h2>Your daily 1C routine</h2>
      <ol class="steps">
        <li>Check your new payments and match each to its invoice.</li>
        <li>Check your reserves; re-reserve anything still waiting for payment.</li>
        <li>Check orders that should ship this week for the green check.</li>
        <li>Report finished services.</li>
        <li>Answer any questions from accounting or the warehouse.</li>
      </ol>
      <h2>Hands-on tasks</h2>
      ${tasks("m9", [
        "Watch your trainer enter a complete dealer order in 1C from start to finish.",
        "Enter a practice invoice for a double bypass door with soft close and a custom height.",
        "Print Invoice(old) and check every line against the website retail total.",
        "Find your open reserves and check their expiry dates.",
        "Set up the multi-warehouse stock report and find one door that is in stock in two warehouses.",
        "Add a Europe privacy handle with Add option and follow the linked-option windows to the end.",
        "Create a practice showroom pick-up order with the (transit) warehouse.",
        "Do the daily 1C routine for one day with your trainer watching."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "Which sales schema do you use for a customer delivery?", o: ["Exhibition", "Movement", "Our delivery", "Any"], a: 2, why: "Our delivery is for customers and dealers' showrooms. Movement is only for our own showrooms. Never Exhibition." },
        { q: "Where do cutting instructions go?", o: ["Comments for print", "The works comments", "An email to the warehouse", "The invoice title"], a: 1, why: "Production does not see comments for print." },
        { q: "Which cut type for a mirror door's height?", o: ["B1 bottom only", "B2 top and bottom", "B5 one side", "None"], a: 1, why: "Doors with glass or mirror in the middle are cut top and bottom, B2, and both sides, B6." },
        { q: "How many soft close kits on a double bypass?", o: ["1", "2", "4", "0"], a: 1, why: "Quantity 2 on every double bypass: one per side." },
        { q: "You add a WC item for a privacy handle. What else is needed?", o: ["Nothing", "The magnetic lock and striker as separate lines", "A deadbolt", "A new invoice"], a: 1, why: "WC and CYL items are only the cover and cylinder." },
        { q: "Should shipping get the dealer discount?", o: ["Yes", "No", "Only in zone A", "Only on doubles"], a: 1, why: "Shipping is never discounted." },
        { q: "How long does the automatic reserve from posting last?", o: ["Forever", "One day", "30 days", "90 days"], a: 1, why: "Posting reserves for one day. Use Reserve to choose a longer term, up to 15 days." },
        { q: "You need a bigger discount than 1C allows. What do you do?", o: ["Type it in anyway", "Use Inquire Exceeding Max Discount; management approves with an SMS code", "Split the invoice", "Lower the price on the website"], a: 1, why: "You can't exceed the maximum without approval." },
        { q: "A customer will collect the order at a showroom. Which warehouse?", o: ["Hook", "The showroom warehouse with (transit) in its name", "Any", "California"], a: 1, why: "Pick-up orders use Pick-up and the showroom's (transit) warehouse." },
        { q: "What does the H51 column show?", o: ["Hinges in stock", "Stock in the Hook 51 warehouse", "Handles", "Orders from 2051"], a: 1, why: "H51 is the Hook 51 warehouse next to Hook." },
        { q: "An installation order is separate from the order with the doors. What must you set?", o: ["Nothing", "The main invoice: the order that holds the doors", "A new client card", "The exhibition schema"], a: 1, why: "The main invoice links the installation to the items." },
        { q: "An installation is finished. What do you do in 1C terms?", o: ["Nothing", "Tell ops so the service is shipped in 1C", "Delete the order", "Create a return"], a: 1, why: "Otherwise 1C shows we still owe the service, and tax can be wrong." },
        { q: "What number do you give production for a question about a cut?", o: ["The customer's phone", "The internal 1C order number", "The zip code", "The SKU only"], a: 1, why: "Production files work by the internal order number." }
      ])}
      ${completeBox("m9")}${pager("m9")}`;
  };

  PAGES.m10 = function () {
    return `<p class="eyebrow">Part C · Module 10</p><h1>Payment, credit and fraud</h1>
      <div class="meta"><span><b>Time</b> about 55 min</span><span><b>Ends with</b> 11-question quiz</span></div>
      <p class="lead">How customers pay, how payments reach the right invoice, deposits and unpaid orders, sales tax, dealer credit, how to protect a sale from chargebacks, and the warning signs of fraud.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Tell customers how and when to pay.</li>
        <li>Know when an order can and cannot ship.</li>
        <li>Make sure every payment lands on the right invoice.</li>
        <li>Handle sales tax and tax-exempt customers correctly.</li>
        <li>Keep the records that win chargeback disputes.</li>
        <li>Spot a likely scam order.</li></ul></div>

      <h2>How customers pay</h2>
      <div class="tablewrap"><table><thead><tr><th>Method</th><th>Notes</th></tr></thead><tbody>
        <tr><td>Card on the website</td><td>Visa, Discover, Amex, Amazon Pay.</td></tr>
        <tr><td>Affirm financing</td><td>Website checkout only.</td></tr>
        <tr><td>Payment link</td><td>Sent with the invoice. The invoice number travels with the payment automatically.</td></tr>
        <tr><td>Card terminal in the showroom</td><td>The invoice number is <b>not</b> attached. Send the receipt and the 1C invoice number to ${who("payments")}.</td></tr>
        <tr><td>Company check, wire or ACH</td><td>Payable to "United Porte Inc". Ask the customer to write the invoice number on it.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Every payment needs an invoice number</strong><p>When a customer pays without an invoice number, or gives the wrong one, tell ${who("payments")} right away with the correct number. When accounting asks about your customers' balances, answer by the end of that week.</p></div>
      <div class="rule"><strong>Payment first</strong><p>Our terms ask for payment when the order is placed, for stock and custom orders. Production and cuts start only after payment. Any exception needs approval.</p></div>

      <h2>Before the customer pays</h2>
      <ol class="steps">
        <li>Send the invoice and ask the customer to <b>sign it</b> or reply by email that everything is correct: sizes, opening type, swing and finish.</li>
        <li>Tell them stock is limited and is held only while the reserve lasts, so pay promptly.</li>
        <li>Send the payment link, and our policy link: paying the invoice means they accept our terms.</li>
      </ol>
      <p><b>Website payment failed?</b> The most common reason is a billing address that doesn't match the card. Ask the customer to enter the address exactly as the bank has it, or send them a payment link.</p>

      <h2>Storage and unpaid orders</h2>
      <ul class="plain">
        <li>Orders must ship within 30 days of the invoice.</li>
        <li>Stored longer: a 10% storage fee per week. After 60 days the order can be cancelled.</li>
        <li>Overdue accounts: 10% monthly interest after 30 days.</li>
      </ul>

      <h2>Sales tax</h2>
      <ul class="plain">
        <li>1C works out the tax from the shipping method and the full address. Set both <b>before</b> you take payment, or the tax changes after the customer has paid.</li>
        <li>Tax-exempt customers: ask ${who("taxexempt")} for the documents we need, before you invoice.</li>
        <li>Restocking fees go on their own invoice. They are not taxed in our registered states, except Pennsylvania (Module 12).</li>
        <li>Unshipped services leave tax uncollected. Report finished services to ${who("ops")} (Module 9).</li>
      </ul>

      <h2>Dealer credit</h2>
      <p>We no longer ship dealer invoices without payment. Releasing a held order for a dealer with unpaid balances needs approval from ${who("approvals")}. Storage fees are the tool for orders that are not collected.</p>
      ${fact("green", "Every call is recorded. For anything unusual, a price exception, a promised date or a special cut, get the customer's approval by email as well.")}

      <h2>Chargebacks</h2>
      <p>A chargeback is when a card customer asks their bank to reverse a payment. We can fight one with records.</p>
      <ul class="plain">
        <li>Keep the signed delivery receipt or the pick-up record. Driver delivery photos are saved in 1C.</li>
        <li>Keep email approvals for the order details.</li>
        <li>For customers with chargeback risk, require ACH or check in full before sending a replacement.</li>
        <li>Every call is recorded. Get anything unusual confirmed by email too.</li>
        <li>"Not received" chargebacks after a contractor collected the order: fight them with the pick-up record.</li>
      </ul>

      <h2>Fraud warning signs</h2>
      <div class="tablewrap"><table><thead><tr><th>Sign</th><th>What to do</th></tr></thead><tbody>
        <tr><td>International shipping request with the customer's own freight forwarder</td><td>Treat as a likely scam. The goods leave and the payment is reversed. Talk to your manager.</td></tr>
        <tr><td>Large first order, rushed, from a new customer</td><td>Search the name, address and phone online before you accept.</td></tr>
        <tr><td>Links sent in chat, even from a known coworker's account</td><td>Don't click. Accounts get hacked. Confirm by phone.</td></tr>
        <tr><td>Address that doesn't match the card or the business</td><td>Ask for verification before you ship.</td></tr>
        <tr><td>A message from a coworker's account that looks odd, or asks you to open a file</td><td>Don't open it. Tell your manager and change your Telegram password.</td></tr>
      </tbody></table></div>
      ${fact("orange", "A real scam pattern in our industry: a big order, the buyer's own freight forwarder picks up, the goods leave the country, and the card payment is reversed weeks later.")}

      <h2>What would you do?</h2>
      <p>Think of your answer first, then open each one.</p>
      <div class="cases">
        <details><summary>A customer paid on the showroom terminal and left.</summary><p>Send the receipt and the 1C invoice number to ${who("payments")} the same day, so the payment lands on the right invoice.</p></details>
        <details><summary>A homeowner wants to pay half now and half on delivery for in-stock doors.</summary><p>Our terms ask for payment when the order is placed. Any exception needs approval from ${who("approvals")}; don't agree to it yourself.</p></details>
        <details><summary>A dealer with an unpaid balance wants the next order shipped.</summary><p>We don't ship dealer orders without payment. Releasing a held order needs approval from ${who("approvals")}.</p></details>
        <details><summary>A paid order has sat in the warehouse for 6 weeks.</summary><p>After 30 days a 10% storage fee applies each week, and after 60 days the order can be cancelled. Remind the customer in writing and agree a pick-up or delivery date.</p></details>
        <details><summary>A contractor says he is tax exempt.</summary><p>Ask ${who("taxexempt")} which documents we need, and get them before you invoice.</p></details>
      </div>

<h2>Deposits for custom work</h2>
      <ul class="plain">
        <li>Stock orders are paid in full when ordered.</li>
        <li>Custom factory orders start with a deposit, often half, and the rest before delivery. Confirm the amount with ${who("ops")}.</li>
        <li>Cut and precut work starts only after payment.</li>
      </ul>
      <h2>Refunds and credits</h2>
      <ul class="plain">
        <li>Refunds are processed by ${who("payments")} after the warehouse confirms the returned items are undamaged.</li>
        <li>A dealer's discount on a website order is paid back as a credit on their account.</li>
        <li>Never promise a refund date yourself. Tell the customer you've passed it to accounting, and follow up.</li>
      </ul>
      <h2>Hands-on tasks</h2>
      ${tasks("m10", [
        "Ask accounting how they apply a wire and a check to an invoice.",
        "Find the driver delivery photos on a delivered order in 1C.",
        "Look up a recent large order's address and phone online, as a practice check.",
        "Take a practice terminal payment receipt and write the message you would send to accounting.",
        "Find one of your invoices with a service on it and check whether the service has been shipped in 1C.",
        "Ask accounting how long a card refund usually takes, and how they tell the customer."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "When does production or cutting start?", o: ["When the order is entered", "After payment", "After delivery", "When the customer calls"], a: 1, why: "Production and cuts start only after payment." },
        { q: "Can Affirm be used for a showroom invoice?", o: ["Yes", "No, Affirm is website checkout only", "Only for dealers", "Only for custom orders"], a: 1, why: "Affirm is available on the website only." },
        { q: "A paid order sits uncollected for 5 weeks. What applies?", o: ["Nothing", "A 10% storage fee per week after 30 days", "Free storage", "Automatic refund"], a: 1, why: "Orders must ship within 30 days; after that, 10% per week." },
        { q: "A new customer wants a big order shipped to their freight forwarder overseas. What do you do?", o: ["Ship it fast", "Treat it as a likely scam and talk to your manager", "Offer a discount", "Ask for a card"], a: 1, why: "This is the most common scam pattern." },
        { q: "A coworker's chat account sends you a link. What do you do?", o: ["Click it", "Confirm with them by phone first", "Forward it", "Ignore all messages"], a: 1, why: "Accounts get hacked." },
        { q: "What helps most to fight a 'not received' chargeback?", o: ["A phone call", "The signed delivery receipt or pick-up record", "An apology", "A discount"], a: 1, why: "Delivery and pick-up records are the evidence." },
        { q: "A customer pays on the showroom terminal. What else do you do?", o: ["Nothing", "Send the receipt and the invoice number to accounting", "Email the customer", "Create a new invoice"], a: 1, why: "Terminal payments don't carry the invoice number." },
        { q: "When should the shipping method and address be set?", o: ["After payment", "Before you take payment", "At delivery", "Never"], a: 1, why: "1C recalculates tax from them. Set them first." },
        { q: "A website payment failed. Most likely reason?", o: ["The door is out of stock", "The billing address doesn't match the card", "The price is wrong", "The website is closed"], a: 1, why: "Billing address mismatch is the most common cause." },
        { q: "What should the customer do with the invoice before paying?", o: ["Nothing", "Sign it or confirm by email that all details are correct", "Print it", "Forward it to a friend"], a: 1, why: "A signed or confirmed invoice protects both sides." },
        { q: "When can a refund for a return be completed?", o: ["Right away", "After the warehouse confirms the items are undamaged", "After 1 year", "Never"], a: 1, why: "The warehouse must check the items first." }
      ])}
      ${completeBox("m10")}${pager("m10")}`;
  };

  PAGES.m11 = function () {
    return `<p class="eyebrow">Part C · Module 11</p><h1>Delivery, pick-up and receiving</h1>
      <div class="meta"><span><b>Time</b> about 50 min</span><span><b>Ends with</b> 11-question quiz</span></div>
      <p class="lead">How orders travel, what customers are told along the way, pick-up at a showroom, what's inside the boxes, and the 48-hour rule that decides every damage claim.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Explain curbside freight, parcel and pick-up.</li>
        <li>Set up a pick-up correctly.</li>
        <li>Prepare customers for buildings that need insurance papers.</li>
        <li>Tell every customer how to inspect their order.</li>
        <li>Answer "where is my order" and "a part is missing" calls quickly.</li></ul></div>

      <h2>How orders travel</h2>
      <div class="tablewrap"><table><thead><tr><th>Method</th><th>Used for</th><th>Know this</th></tr></thead><tbody>
        <tr><td>UPL Logistics (our own delivery service)</td><td>Most orders</td><td>Scheduled routes with several stops. The customer gets tracking emails with estimated dates, which can change with weather, roads or traffic. Routes close in the morning; give a range, not a route date.</td></tr>
        <tr><td>Partner freight carrier (LTL)</td><td>Some large orders</td><td>Curbside delivery only. Lift gate and inside delivery cost extra.</td></tr>
        <tr><td>Parcel (UPS)</td><td>Small parcels: hardware and small items</td><td>Anything 96 in. or longer costs about $150 more by UPS.</td></tr>
        <tr><td>Showroom pick-up</td><td>Customers who collect</td><td>By appointment only, during that showroom's hours.</td></tr>
      </tbody></table></div>
      <ul class="plain">
        <li>Freight is counted in slabs: a double door is 2 slabs.</li>
        <li>Inside or upstairs delivery: about $10 per slab per floor.</li>
        <li>Dealers may use their own freight.</li>
        <li>At delivery the customer gets a packing slip, never a priced invoice.</li>
      </ul>
      ${busy()}

      <h2>What the customer is told along the way</h2>
      <ul class="plain">
        <li>When the route closes and the driver leaves, the customer gets a text message, and an email if the email field on the invoice is filled in. No phone number on the invoice means no messages.</li>
        <li>If the customer needs a call before the driver arrives, write it in the invoice comments and repeat it to the customer. Drivers sometimes still leave the door at the front of the house, so the customer should plan for that.</li>
        <li>Driver delivery photos are saved in 1C. Use them when a customer says nothing arrived.</li>
        <li>Shipping status questions: ask ${who("shipping")}.</li>
      </ul>
      ${fact("blue", "Need hardware sooner than the door? Small items can sometimes go ahead by UPS while the doors follow on the truck. Ask ops before you promise it.")}

      <h2>Pick-up</h2>
      <ol class="steps">
        <li>Place the order as Pick-up with the showroom's (transit) warehouse (Module 9).</li>
        <li>Book an appointment with the showroom, during its hours.</li>
        <li>When the customer arrives, check every box against the invoice: model, size, color and swing. A wrong door handed over at pick-up costs a second trip.</li>
        <li>The customer opens and inspects before leaving. Damage on a picked-up order stays with the customer.</li>
        <li>The manager who hands over the goods creates the sale in 1C (Realize order).</li>
      </ol>

      <h2>Buildings that need insurance papers</h2>
      <p>Manhattan and many apartment buildings demand a Certificate of Insurance (COI) before a delivery, often at the last minute. We can get one from our broker, but it takes time. Ask for the building's COI template when you take the order.</p>
      ${fact("blue", "Missing a cylinder or hole caps? They ship in a small box inside the door packaging. Ask the customer to check there first. It solves most 'missing parts' calls.")}

      <h2>What's in the boxes</h2>
      <div class="tablewrap"><table><thead><tr><th>Part</th><th>Where it is, or what to know</th></tr></thead><tbody>
        <tr><td>Cylinder, turnknob, hole caps</td><td>Small box inside the door packaging</td></tr>
        <tr><td>Hinges</td><td>Regular hinge packs include their screws. Concealed hinges come without screws.</td></tr>
        <tr><td>Frame</td><td>Hinge holes are pre-drilled, but there are no screws for fixing the frame into the opening. The installer supplies them.</td></tr>
        <tr><td>Floor guide (sliding doors)</td><td>Inside the hardware packaging</td></tr>
        <tr><td>Astragal (double doors)</td><td>In the frame packaging, not fitted</td></tr>
        <tr><td>Exterior trims</td><td>A separate product, not in the door box</td></tr>
        <tr><td>Smart or fingerprint lock</td><td>Ships in its own box. It is not fitted to the door.</td></tr>
      </tbody></table></div>

      <h2>Weights to plan for</h2>
      <div class="tablewrap"><table><thead><tr><th>Item</th><th>About</th></tr></thead><tbody>
        <tr><td>Interior door 36 x 80 in.</td><td class="num">60 lbs</td></tr>
        <tr><td>Interior door 36 x 96 in.</td><td class="num">75 lbs</td></tr>
        <tr><td>Interior frame</td><td class="num">20 lbs</td></tr>
        <tr><td>Trim pack</td><td class="num">8 lbs</td></tr>
        <tr><td>Aluminium entry door with frame</td><td class="num">200 lbs</td></tr>
        <tr><td>Double door pallet</td><td class="num">600 lbs</td></tr>
      </tbody></table></div>
      <p>Packages are about 1 in. larger than the door.</p>

      <h2>The 48-hour rule</h2>
      <div class="rule"><strong>Inspect within 48 hours</strong><p>Customers must open and inspect everything within 48 hours of delivery or pick-up. Missing parts and shipping damage reported later are not replaced. Tell every customer this when they order, and again when it ships.</p></div>
      <ol class="steps">
        <li>Before signing, look for visible damage and write it on the delivery receipt.</li>
        <li>Signing a clean receipt confirms the order arrived in good condition.</li>
        <li>Open every box within 48 hours and check for hidden damage.</li>
        <li>Report anything with photos right away.</li>
      </ol>
      <p>Freight carriers turn down almost every claim raised more than about 5 days after delivery, so speed matters.</p>
      <div class="code"><strong>What to tell the customer</strong><p>When your order arrives, please check every box for damage before you sign, and write any damage on the delivery receipt. Then open and inspect everything within 48 hours and send us photos of any problem. After 48 hours we can no longer replace missing or damaged items.</p></div>
      ${fact("orange", "An aluminium entry door with its frame weighs about 200 lbs, and double doors ship on a pallet of about 600 lbs. Customers should have help ready to unload.")}

      <h2>What would you do?</h2>
      <p>Think of your answer first, then open each one.</p>
      <div class="cases">
        <details><summary>"Tracking says delivered, but nothing is here."</summary><p>Check the driver's delivery photos in 1C and ask ${who("shipping")}. Ask the customer to check around the property. If it is still missing, escalate the same day.</p></details>
        <details><summary>"There are no screws for the frame."</summary><p>Frames don't include screws for fixing into the opening; installers use their own. Hinge screws come with regular hinge packs.</p></details>
        <details><summary>The customer signed for a damaged pallet without writing anything.</summary><p>Ask for photos right away and report it. Explain that a clean signature makes a carrier claim much harder, and that damage must be written on the receipt next time.</p></details>
        <details><summary>A Manhattan building wants insurance papers tomorrow.</summary><p>Ask for the building's COI template now and pass it on immediately. COIs take time, so the delivery may need a new date.</p></details>
        <details><summary>A customer wants to pick up today, but the order has precuts in progress.</summary><p>Work on the door must finish first. Check with ${who("ops")} and give a realistic window.</p></details>
      </div>

<h2>Routes and regions</h2>
      <ul class="plain">
        <li>Regional routes leave on set days and close in the morning. An order that misses its route usually slips 3 to 5 days.</li>
        <li>Long-distance regions get trucks less often, so delivery there takes longer and can vary more.</li>
        <li>Orders with work on the door miss the current truck until the work is done.</li>
        <li>Never give a route date as a promise. Give a range and say it's an estimate.</li>
      </ul>
      <h2>Getting it there faster</h2>
      <ul class="plain">
        <li>Send small hardware ahead by UPS while the doors follow on the truck (ask ops first).</li>
        <li>Upgrade to a freight carrier on a pallet for some routes.</li>
        <li>Orders with no work on the door can sometimes join an earlier route.</li>
      </ul>
      <h2>Delivering to a showroom after hours</h2>
      <p>A driver can leave goods at a closed showroom only if it was arranged in advance, with a door code and someone able to open it from inside.</p>
      <h2>Hands-on tasks</h2>
      ${tasks("m11", [
        "Book a practice pick-up appointment with your showroom.",
        "Open a delivered door box with the warehouse and find the small parts box.",
        "Read the inspection message aloud to your trainer as if on a call.",
        "Find the driver delivery photos for a delivered order in 1C.",
        "Check one pick-up order box by box against its invoice before it is handed over.",
        "Ask the warehouse which days each regional route leaves."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "Within how long must customers inspect their order?", o: ["30 days", "48 hours", "1 week", "Before installation, whenever"], a: 1, why: "Missing parts and damage are judged against 48 hours." },
        { q: "The driver hands over the order and the customer signs without checking. Damage is found later. What happened?", o: ["Nothing; we replace it", "The clean signature confirmed good condition, which weakens the claim", "The driver pays", "The warehouse pays"], a: 1, why: "Damage must be written on the receipt before signing." },
        { q: "Freight carriers deliver…", o: ["Inside, upstairs", "Curbside only", "To the room", "Installed"], a: 1, why: "Inside delivery and lift gate cost extra." },
        { q: "A Manhattan building asks for a COI. When should you ask for the template?", o: ["When you take the order", "On delivery day", "Never", "After delivery"], a: 0, why: "COIs take time from our broker." },
        { q: "A customer says the cylinder is missing. First step?", o: ["Ship a new door", "Ask them to check the small box inside the door packaging", "Refund", "Send an installer"], a: 1, why: "Small parts ship inside the door packaging." },
        { q: "How many slabs is a double door for freight?", o: ["1", "2", "3", "4"], a: 1, why: "Freight is counted in slabs." },
        { q: "Why must every invoice have a phone number?", o: ["For marketing", "Delivery text messages go to it", "It's optional", "For the bonus"], a: 1, why: "No phone number means no delivery messages." },
        { q: "A customer says the frame came without screws. What do you tell them?", o: ["We forgot them", "Frames don't include screws for the opening; installers use their own", "Return the frame", "Screws are in the hinge box"], a: 1, why: "Hinge holes are pre-drilled, but fixing screws aren't supplied." },
        { q: "At a showroom pick-up, what do you check before handing over?", o: ["Nothing", "Every box against the invoice: model, size, color, swing", "Only the customer's ID", "The weather"], a: 1, why: "A wrong door handed over means a second trip and an unhappy customer." },
        { q: "Where is the astragal for a double door?", o: ["Fitted to the door", "In the frame packaging", "Sold separately", "In the handle box"], a: 1, why: "It ships in the frame packaging, not fitted." },
        { q: "An order with precuts. Can it make today's truck?", o: ["Always", "No, not until the work is finished", "Only if paid by card", "Yes, the cuts are done on site"], a: 1, why: "Work on the door must finish before shipping." }
      ])}
      ${completeBox("m11")}${pager("m11")}`;
  };

  PAGES.m12 = function () {
    return `<p class="eyebrow">Part D · Module 12</p><h1>Returns, exchanges and claims</h1>
      <div class="meta"><span><b>Time</b> about 65 min</span><span><b>Ends with</b> 12-question quiz</span></div>
      <p class="lead">What can come back and what can't, the fees and how to invoice them, the evidence we need, how to handle a complaint from first call to fix, how to troubleshoot before calling something defective, and how to process an exchange.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Tell a customer if an item can be returned, and what it costs.</li>
        <li>Ask for the right photos or video.</li>
        <li>Troubleshoot the most common complaints.</li>
        <li>Set up an exchange correctly in 1C.</li>
        <li>Invoice a restocking fee the right way.</li>
        <li>Take a complaint call and pass it on with everything the next person needs.</li></ul></div>

      <h2>Return rules</h2>
      <div class="tablewrap"><table><thead><tr><th>Rule</th><th>Detail</th></tr></thead><tbody>
        <tr><td>Window</td><td>30 days from delivery or pick-up. Missing parts and damage: 48 hours.</td></tr>
        <tr><td>Approval</td><td>Returns need written or email authorization first.</td></tr>
        <tr><td>Condition</td><td>Original packaging, unused, with proof of purchase.</td></tr>
        <tr><td>Restocking fee</td><td>25% under our terms. Waiving it needs approval from ${who("approvals")}.</td></tr>
        <tr><td>Shipping</td><td>Original and return shipping are not refunded.</td></tr>
        <tr><td>Handles not returned</td><td>$150 each is charged ($300 for a double).</td></tr>
        <tr><td>Wrong item ordered by the customer</td><td>A customer's own mistake, such as the wrong swing or size, is a return or exchange with the restocking fee and shipping.</td></tr>
      </tbody></table></div>

      <h2>Invoicing a restocking fee</h2>
      <ul class="plain">
        <li>The restocking fee always goes on <b>its own invoice</b>, with nothing else on it. 1C blocks a mixed invoice.</li>
        <li>It is not taxed in our registered states, <b>except Pennsylvania</b>, where it is taxable.</li>
        <li>When possible, include the return shipping in the same line, named exactly <b>Restocking Fee</b>.</li>
        <li>The fee is worked out on what the customer actually paid for the returned items, after discount. On a door exchange, charge it on the slab being returned, not the whole set.</li>
      </ul>
      <div class="rule"><strong>Never returnable</strong><p>Special orders, custom and non-stock items, cut or altered items (including jambs), and items with factory cuts. Hidden and frameless doors are treated as custom.</p></div>

      <h2>Evidence we need</h2>
      <ul class="plain">
        <li><b>Damage:</b> photos of the damage and the whole door.</li>
        <li><b>Free replacement:</b> a video showing the problem.</li>
        <li><b>Color or finish differences:</b> photos of the factory stickers on each door.</li>
        <li><b>Exterior door leaks:</b> a photo of the whole door and its canopy.</li>
        <li><b>Lock or closing problems:</b> a short video showing the problem, so the installer brings the right parts.</li>
        <li><b>Wrong item received:</b> photos of the box labels and the door sticker.</li>
      </ul>
      ${fact("green", "For small scratches and dents, the usual fix is a touch-up kit, not a new door. It is faster for the customer and keeps their install on schedule.")}

      <h2>Taking a complaint call</h2>
      <ol class="steps">
        <li><b>Listen and stay calm.</b> Don't just transfer the call. Apologize for the trouble and own the next step.</li>
        <li><b>Collect the basics:</b> order number, name, phone, address, what is wrong, and since when. If they don't have the order number, ask them to check their email for the invoice.</li>
        <li><b>Ask for photos or a video</b> (see Evidence above).</li>
        <li><b>Try the checks below</b> while you have them on the phone.</li>
        <li><b>Pass it on</b> with everything in one message: to ${who("service")} for customer-service cases, to ${who("repairs")} for installation and repair visits, to ${who("ops")} for replacements.</li>
        <li><b>Log it in the CRM</b> and tell the customer when they will hear back. Then make sure they do.</li>
      </ol>
      <div class="rule"><strong>Don't send customers to the installers</strong><p>Never give out installers' phone numbers, and don't ask an installer to call a customer without the order number and a clear description. Installers are on jobs; customer support gathers the facts first.</p></div>
      ${fact("orange", "Complaints grow when nobody calls back. Most escalations to a manager start with 'I called three times and nobody answered.'")}

      <h2>Troubleshoot first</h2>
      <p>Most complaints are adjustments, not defects. Walk the customer or installer through these first.</p>
      <div class="tablewrap"><table><thead><tr><th>Complaint</th><th>Check first</th></tr></thead><tbody>
        <tr><td>"The lock doesn't work."</td><td>Have the installer adjust the hinges and latch. This fixes almost every lock complaint.</td></tr>
        <tr><td>"Air comes through."</td><td>Adjust the hinges and the locking hooks.</td></tr>
        <tr><td>"The key won't turn" on a PVC door</td><td>Lift the handle up first, then turn the key.</td></tr>
        <tr><td>"Parts are missing."</td><td>Check the small box inside the door packaging.</td></tr>
        <tr><td>"Water gets in" on an exterior door</td><td>Is there a canopy over the door?</td></tr>
        <tr><td>"The glass is cracked."</td><td>Glass is not sold separately. A cracked glass panel means a new slab.</td></tr>
        <tr><td>"The door rubs or won't close" on an interior door</td><td>Adjust the hinges. If the frame is twisted, the frame screws are probably too long and pull the frame: use shorter screws with shims behind the frame.</td></tr>
        <tr><td>"The exterior door doesn't latch" or "pops open"</td><td>Adjust the striker. If needed, put two M5 washers between the metal plate and the striker.</td></tr>
        <tr><td>"The key turns and turns" on an exterior lock</td><td>The cylinder may not be seated. Move it slightly in or out while turning the turnknob until it clicks.</td></tr>
        <tr><td>"It's locked even in day mode"</td><td>Check the day/night switch and the striker position. Send a video to ${who("ops")} if it continues.</td></tr>
        <tr><td>"Water comes in at the bottom"</td><td>Is there a canopy? Is the bottom seal in place? The climatic drop seal is free.</td></tr>
        <tr><td>"The seal is coming off the frame"</td><td>We send replacement sealant by the meter.</td></tr>
        <tr><td>"The two doors are different colors"</td><td>Primed versus finished, or gloss versus matte, look different. Check the invoice, then ask for sticker photos.</td></tr>
        <tr><td>"The door isn't the size I ordered"</td><td>Compare the slab with the invoice. Customers often expect the listed size to be the opening, or don't expect a bifold to be two slabs.</td></tr>
      </tbody></table></div>
      ${fact("green", "Magnetic catches and strikers are usually drilled after the door is hung, so they line up perfectly. A door that arrives without that hole is not missing anything.")}

      <h2>Exchanges in 1C</h2>
      <ul class="plain">
        <li>An exchange always needs a return document, created against the <b>original</b> order.</li>
        <li>The replacement invoice and the return must carry the <b>same price</b>, or the books show us owing the customer.</li>
        <li>Exception: if the old item can't come back (already installed, short-shipped, can't be collected), the replacement goes at $0.01 and the return is deleted.</li>
        <li>List only the items actually being replaced.</li>
        <li>If the warehouse picked the wrong item and the box is unopened, they swap it with no paperwork.</li>
      </ul>
      <div class="rule"><strong>When we are at fault</strong><p>We pay the installer's call-out. Repair visits go on a repair call invoice. Refunds are processed by accounting.</p></div>
      ${fact("blue", "Keep your own email trail on every return. Warehouse check-ins are sometimes missed, and ops accepts your emails as proof that an item came back.")}

      <h2>Options when something is damaged</h2>
      <div class="tablewrap"><table><thead><tr><th>Situation</th><th>Usual solution</th></tr></thead><tbody>
        <tr><td>Small scratch or dent</td><td>Touch-up, or a small discount</td></tr>
        <tr><td>Door with concealed-hinge cuts the customer wants to return</td><td>Offer a credit to keep it; these doors are hard to resell</td></tr>
        <tr><td>Damage reported after the 48 hours</td><td>A discounted replacement slab, with a comment to pull it from the same factory batch</td></tr>
        <tr><td>Damage our fault, reported in time, with photos or video</td><td>Replacement</td></tr>
      </tbody></table></div>
      <p>Any discount or waiver beyond the standard needs approval from ${who("approvals")}.</p>

<h2>Rework on a delivered door</h2>
      <p>When a door already delivered comes back to be changed, these are the usual prices. There is no discount on rework, and it takes about 5 to 7 business days after the doors return.</p>
      <div class="tablewrap"><table><thead><tr><th>Rework</th><th>Price</th></tr></thead><tbody>
        <tr><td>Re-trimming a door</td><td class="num">$75 per slab</td></tr>
        <tr><td>New concealed-hinge cuts</td><td class="num">$50 per door</td></tr>
        <tr><td>Magnetic handle or lock cuts</td><td class="num">$50</td></tr>
        <tr><td>Precut for hardware the customer supplies</td><td class="num">$250 first door, $50 each after</td></tr>
        <tr><td>New prehung (assembly)</td><td class="num">$99</td></tr>
      </tbody></table></div>
      <p>We are not responsible for damage on doors that were already picked up once. Production does not make new machine programs for hardware we don't supply.</p>

      <h2>Re-cutting a delivered door in 1C</h2>
      <ol class="steps">
        <li>Copy the original invoice and keep only the slabs.</li>
        <li>Add the cut services and the price.</li>
        <li>Create a return document for the old slabs, against the original order.</li>
        <li>Write the old order number in the works comments, so production uses the returned doors.</li>
      </ol>
      <h2>Hands-on tasks</h2>
      ${tasks("m12", [
        "Read the return and restocking section of our Terms of Sale.",
        "Watch your trainer create a return and an exchange in 1C.",
        "Role-play a 'the lock doesn't work' call and walk the customer through hinge adjustment.",
        "Write the hand-off message for a complaint, with every detail the next person needs.",
        "Watch your trainer create a restocking fee invoice.",
        "Walk through a practice re-cut in 1C with your trainer."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "How long do customers have to return an unopened stock door?", o: ["48 hours", "30 days", "90 days", "1 year"], a: 1, why: "30 days from delivery or pick-up. Damage and missing parts: 48 hours." },
        { q: "Can a door that was cut to size be returned?", o: ["Yes", "Yes, with 25% fee", "No, never", "Only within 48 hours"], a: 2, why: "Cut or altered items are never returnable." },
        { q: "What is the restocking fee under our terms?", o: ["0%", "10%", "25%", "50%"], a: 2, why: "25%. Waiving it needs approval from " + whoText("approvals") + "." },
        { q: "A customer says the lock doesn't work. First step?", o: ["Send a new door", "Have the installer adjust hinges and latch", "Refund", "Replace the lock"], a: 1, why: "Almost every lock complaint is an adjustment." },
        { q: "What evidence do we need for a free replacement?", o: ["A phone call", "A video of the problem", "Nothing", "A letter"], a: 1, why: "Free replacements need video." },
        { q: "An exchange return document is created against…", o: ["The replacement invoice", "The original order", "Any order", "No order"], a: 1, why: "Always against the original order the goods came from." },
        { q: "A customer kept their handles when returning a door. What applies?", o: ["Nothing", "$150 per handle", "$15 per handle", "Full refund"], a: 1, why: "Unreturned handles are charged at $150 each." },
        { q: "How is a restocking fee invoiced?", o: ["On the replacement invoice", "On its own invoice, nothing else on it", "Added to shipping", "Not invoiced"], a: 1, why: "1C blocks a restocking fee mixed with other items." },
        { q: "In which state is the restocking fee taxed?", o: ["New York", "Pennsylvania", "California", "None"], a: 1, why: "Not taxed in our registered states, except Pennsylvania." },
        { q: "An exterior door pops open on its own. First check?", o: ["Replace the door", "Adjust the striker, or add washers behind it", "Refund", "Change the hinges"], a: 1, why: "It's almost always the striker adjustment." },
        { q: "A customer asks for the installer's phone number. What do you do?", o: ["Give it", "Don't; collect the details and pass them on yourself", "Give your own number", "Tell them to search online"], a: 1, why: "Customer support gathers the facts; installers aren't a call center." },
        { q: "A customer wants a delivered door re-trimmed. Price?", o: ["Free", "$75 per slab", "$500", "$5"], a: 1, why: "Rework has its own price list and no discount." }
      ])}
      ${completeBox("m12")}${pager("m12")}`;
  };

  PAGES.m13 = function () {
    return `<p class="eyebrow">Part D · Module 13</p><h1>Warranty</h1>
      <div class="meta"><span><b>Time</b> about 55 min</span><span><b>Ends with</b> 11-question quiz</span></div>
      <p class="lead">What our warranty covers, what it doesn't, the install and storage rules that keep it valid, how to file a claim, and how real warranty cases are handled.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>State the warranty period for each product.</li>
        <li>Name the main exclusions.</li>
        <li>Tell customers how to store and install doors to keep the warranty.</li>
        <li>Collect everything needed for a claim.</li>
        <li>Tell a warranty problem from an installation or adjustment problem.</li></ul></div>

      <h2>Coverage</h2>
      <div class="tablewrap"><table><thead><tr><th>Product</th><th>Warranty</th></tr></thead><tbody>
        <tr><td>Doors</td><td>2 years from purchase or delivery</td></tr>
        <tr><td>Factory finishes (painted, PPL, eco-veneer)</td><td>1 year against peeling, checking and cracking</td></tr>
        <tr><td>Vanities</td><td>1 year</td></tr>
        <tr><td>Electric and smart locks</td><td>1 year</td></tr>
        <tr><td>Primer</td><td>Not covered. Primer is not a finish.</td></tr>
      </tbody></table></div>
      <p>The door warranty is for the original buyer only and cannot be transferred. It covers doors installed in US homes.</p>
      <div class="rule"><strong>Product warranty versus installation warranty</strong><p>Our warranty covers the product. Installers stand behind their own installation work. A problem caused by how a door was hung is an installation issue, and a third-party install that doesn't follow our instructions can void the product warranty.</p></div>

      <h2>What is not covered</h2>
      <ul class="plain">
        <li>Exterior doors without a canopy or overhang above them.</li>
        <li>Improper installation, storage, care or finishing, including third-party installs that don't follow our instructions.</li>
        <li>Damage from sun, water, heat or humidity, or from installing while plaster or cement is still wet.</li>
        <li>Holes or cuts made by others, and locks or hardware that are not ours.</li>
        <li>Finishes applied after delivery, and normal wear.</li>
        <li>Small color or texture differences in factory finishes, and slight swelling or shrinking with the seasons.</li>
      </ul>
      ${fact("orange", "Doors are wood products and move with the air. We specify 25 to 55% humidity and 50 to 90°F for storage and installation.")}

      <h2>The canopy rule</h2>
      <p>Exterior doors must have a canopy, porch roof or overhang above them to keep the warranty. Any cover counts. It is stated on the product page, but customers miss it, and some have chosen not to buy because of it, so raise it early.</p>
      <ul class="plain">
        <li>Say it when you quote, write it on the invoice, and repeat it at delivery.</li>
        <li>Offer the climatic drop seal for the bottom of the door. It is free.</li>
        <li>Some exterior models have a tall threshold. Tell the customer before they buy if a low step matters to them.</li>
      </ul>

      <h2>Allowed tolerances</h2>
      <div class="tablewrap"><table><thead><tr><th>Measure</th><th>Allowed</th></tr></thead><tbody>
        <tr><td>Width, height, thickness</td><td class="num">± 1/8 in.</td></tr>
        <tr><td>Square, corner to corner</td><td class="num">± 1/8 in.</td></tr>
        <tr><td>Warp, across a section up to 42 x 96 in.</td><td class="num">up to 1/4 in.</td></tr>
      </tbody></table></div>
      <p>A door within these limits is not defective.</p>

      <h2>Storage and installation rules</h2>
      <ul class="plain">
        <li>Store doors flat and fully supported, never leaning. Keep the spacers between doors until they are hung.</li>
        <li>Deliver only after plaster, drywall and cement are dry.</li>
        <li>Use 2 hinges up to 80 in., and 3 hinges up to 90 in.</li>
        <li>When fitting on site: trim the width equally from both sides, at most 1/8 in. per side. Never trim the top. No more than 1/4 in. off the bottom without extra blocking.</li>
      </ul>
      ${fact("green", "If a door arrives with a slight warp, we may wait up to 12 months before deciding a claim. Many doors settle once they adjust to the home.")}

      <h2>Filing a claim</h2>
      <p>The customer emails <b>sales@unitedporte.us</b> with:</p>
      <ol class="steps">
        <li>A description and photos of the problem.</li>
        <li>The address where the door is installed, and the builder or installer.</li>
        <li>Proof of purchase and the install date.</li>
        <li>A short explanation, and confirmation that none of the exclusions caused it.</li>
      </ol>
      <div class="rule"><strong>What we do</strong><p>We choose to repair, replace or refund the original price. We do not pay for labor, re-hanging, refinishing or painting, and our limit is the original purchase price.</p></div>

      <h2>Warranty cases you'll see</h2>
      <div class="tablewrap"><table><thead><tr><th>Case</th><th>How it's handled</th></tr></thead><tbody>
        <tr><td>Finish peeling on a painted or laminated door within a year</td><td>Covered. Collect photos and the stickers; replacement through ops.</td></tr>
        <tr><td>Smart or fingerprint lock stops working within a year</td><td>Covered. We ship a new lock for the customer to fit. We don't pay a technician's travel for it.</td></tr>
        <tr><td>Seal coming away from an exterior frame</td><td>We send replacement sealant. Ask for a photo first.</td></tr>
        <tr><td>Exterior door leaks, no canopy</td><td>Not covered. Offer the drop seal and a paid repair visit.</td></tr>
        <tr><td>Barn door sags because the wall wasn't reinforced</td><td>Not covered. The wall must carry the weight; installers warn about this.</td></tr>
        <tr><td>Door rubs or won't latch after a few months</td><td>Adjustment, not a defect. Walk them through it, or book a paid repair visit.</td></tr>
        <tr><td>Door arrives slightly warped</td><td>Check against the tolerances. Doors often settle once they adjust to the home.</td></tr>
      </tbody></table></div>
      <p>Repair visits are booked with ${who("repairs")}. When the problem is ours, we pay the visit; when it isn't, the customer does.</p>
      ${fact("blue", "Painted white doors can be repainted by the customer, with no guarantee the new paint will hold. Laminated and film finishes can't be repainted or stained.")}

      <h2>What would you do?</h2>
      <p>Think of your answer first, then open each one.</p>
      <div class="cases">
        <details><summary>The paint on a primed door is peeling.</summary><p>Primer is not a finish and is not covered. The door needed to be painted after installation.</p></details>
        <details><summary>A new homeowner asks to use the previous owner's warranty.</summary><p>The warranty is for the original buyer only and doesn't transfer. Offer a paid repair visit if they need help.</p></details>
        <details><summary>A door has a slight warp, about 3/16 in.</summary><p>That is within our 1/4 in. tolerance, so it is not a defect. Many doors settle once they adjust to the home; ask the customer to check again in a few weeks.</p></details>
        <details><summary>Doors were installed while the new drywall was still wet, and now they've swollen.</summary><p>Damage from moisture or installing before plaster and drywall were dry is not covered. Explain the storage and installation rules kindly.</p></details>
        <details><summary>An exterior door with a canopy leaks at the bottom.</summary><p>Ask for photos and check the bottom seal and the climatic drop seal. Book a repair visit with ${who("repairs")} if it isn't an easy fix.</p></details>
      </div>

<h2>Care tips to give customers</h2>
      <ul class="plain">
        <li>Clean doors with a soft, damp cloth; no solvents or abrasive cleaners.</li>
        <li>Keep humidity steady; very dry or very damp rooms make wood products move.</li>
        <li>Adjust hinges after the first weeks if a door starts to rub; it's normal as the house settles.</li>
        <li>Exterior doors: keep the bottom seal and drain clear, and check the seals each season.</li>
        <li>Metal-plastic doors: lift the handle before turning the key.</li>
        <li>Smart locks: change the batteries before they run out, and keep the backup key outside the house.</li>
      </ul>
      <h2>Hands-on tasks</h2>
      ${tasks("m13", [
        "Read the full warranty page on unitedporte.us.",
        "Check how doors are stored in the warehouse against the storage rules.",
        "Draft a reply to a warranty claim that is missing photos.",
        "Write how you would explain the canopy rule to a customer buying an entry door.",
        "Write a short care message you could send with every delivery."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "How long is the door warranty?", o: ["1 year", "2 years", "5 years", "Lifetime"], a: 1, why: "2 years from purchase or delivery." },
        { q: "A primed door's surface peels. Covered?", o: ["Yes", "No, primer is not a finish", "Only for 1 year", "Only outdoors"], a: 1, why: "Primer is not warranted." },
        { q: "An exterior door with no overhang leaks. Covered?", o: ["Yes", "No, a canopy is required", "Half", "Only the glass"], a: 1, why: "No overhead protection voids exterior door coverage." },
        { q: "How much warp is allowed?", o: ["None", "Up to 1/4 in.", "Up to 1 in.", "Up to 1/2 in."], a: 1, why: "Up to 1/4 in. across a section up to 42 x 96 in." },
        { q: "How many hinges on a 90 in. door?", o: ["2", "3", "4", "1"], a: 1, why: "2 hinges up to 80 in., 3 up to 90 in." },
        { q: "Can the warranty be transferred to a new owner?", o: ["Yes", "No, original buyer only", "With a fee", "After 1 year"], a: 1, why: "It is non-transferable." },
        { q: "A fingerprint lock stops working after 6 months. What happens?", o: ["Not covered", "We ship a new lock for the customer to fit", "We pay a technician to visit", "Full refund of the door"], a: 1, why: "Electric locks have a 1-year warranty; we ship a new lock." },
        { q: "Who covers a problem caused by how the door was hung?", o: ["Our product warranty", "The installer's own installation warranty", "Nobody", "The factory"], a: 1, why: "Installers stand behind their work; our warranty covers the product." },
        { q: "When should you mention the canopy rule?", o: ["Only if they ask", "When you quote, on the invoice, and at delivery", "After a leak", "Never"], a: 1, why: "Customers miss it on the product page." },
        { q: "A barn door sags because the wall wasn't reinforced. Covered?", o: ["Yes", "No, the wall must carry the weight", "Half", "Only the rail"], a: 1, why: "It's a wall problem, not a product defect." },
        { q: "A customer asks how to clean their doors. What do you say?", o: ["Any strong cleaner", "A soft, damp cloth, no solvents or abrasives", "A pressure washer", "Never clean them"], a: 1, why: "Harsh cleaners damage factory finishes." }
      ])}
      ${completeBox("m13")}${pager("m13")}`;
  };

  PAGES.m14 = function () {
    return `<p class="eyebrow">Part D · Module 14</p><h1>Dealer program</h1>
      <div class="meta"><span><b>Time</b> about 60 min</span><span><b>Ends with</b> 13-question quiz</span></div>
      <p class="lead">Who our dealers are, which showrooms they run, what a dealer liaison does, dealer pricing and obligations, opening an account, partnership formats, and handling dealer escalations.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Tell a corporate showroom from a dealer-operated one.</li>
        <li>Explain what a dealer liaison does.</li>
        <li>Explain how dealer pricing works.</li>
        <li>List what a dealer must do to sell our products.</li>
        <li>Open a dealer account.</li>
        <li>Handle a dealer escalation calmly and by the rules.</li></ul></div>

      <h2>Who our dealers are</h2>
      <p>A dealer is a business that resells our products but is not owned by the corporate office. Some dealers run a branded United Porte showroom; others sell from their own store without our branding. Either way, they buy from us at dealer pricing and sell to their own customers.</p>
      <div class="tablewrap"><table><thead><tr><th>Corporate showrooms</th><th>Dealer-operated showrooms</th></tr></thead><tbody>
        <tr><td><b>New York and New Jersey:</b> Bayonne, Brooklyn, Staten Island, Farmingdale, and Industry City (opening soon)</td><td><b>New York:</b> Port Jervis</td></tr>
        <tr><td><b>California:</b> San Jose, San Bruno, Santa Fe Springs</td><td><b>Pennsylvania:</b> Huntingdon Valley</td></tr>
        <tr><td><b>Texas:</b> Richmond</td><td><b>Florida:</b> North Miami Beach, Fort Lauderdale, Fort Myers</td></tr>
        <tr><td></td><td><b>Illinois:</b> Carpentersville, River Grove</td></tr>
        <tr><td></td><td><b>Southwest:</b> Albuquerque, Scottsdale, Sandy</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>The simple rule</strong><p>Corporate showrooms are the ones in New York and New Jersey (except Port Jervis), California and Texas. Every other showroom is run by a dealer, and so is every store that sells our doors without our branding.</p></div>
      <p>Why it matters: a dealer-operated showroom sets its own customer prices and handles its own customers. When one of their customers calls us, find out which showroom they bought from before you answer about price, pick-up or returns.</p>

      <h2>Dealer liaisons</h2>
      <p>Some managers become a dealer's liaison: their main contact at United Porte. A liaison takes the dealer's orders and helps them work with the company.</p>
      <div class="tablewrap"><table><thead><tr><th>As a liaison you</th><th>How</th></tr></thead><tbody>
        <tr><td>Take the dealer's orders</td><td>Enter them in 1C with the dealer's prefix and order number, at the dealer's discount level.</td></tr>
        <tr><td>Check every order before it's placed</td><td>Sizes, swings, finishes, hardware and cuts, the same as any order (Modules 4 and 9).</td></tr>
        <tr><td>Keep orders moving</td><td>Payment comes before shipping. Pass on stock, ETAs and delays from ${who("ops")}.</td></tr>
        <tr><td>Answer their questions</td><td>Products, lead times, delivery, returns and warranty. If you don't know, find out from the right person on the contact list.</td></tr>
        <tr><td>Pass on requests you can't approve</td><td>Extra discounts, restocking waivers and releasing held orders go to ${who("approvals")}.</td></tr>
        <tr><td>Keep a written record</td><td>Confirm order details and any exceptions by email or in the chat.</td></tr>
      </tbody></table></div>
      ${fact("blue", "A dealer talks to us through their liaison. If a dealer you don't look after contacts you, help with the question and let their liaison know.")}

      <h2>Dealer pricing</h2>
      <ul class="plain">
        <li>Website prices are the retail baseline. The dealer discount is applied on the invoice, never worked out from the website.</li>
        <li>Discount levels are set per account. Ask your manager for a dealer's level before you quote.</li>
        <li>A dealer discount applies on top of a promo price.</li>
        <li>Shipping is never discounted, including expedited shipping.</li>
        <li>Pricing can change for dealers whose purchases in the last 6 months are under $75,000.</li>
        <li>A dealer's discount on a website or Affirm order is paid back as a credit.</li>
      </ul>

      <h2>Dealer obligations</h2>
      <ul class="plain">
        <li>Advertise under the United Porte name and use our model names and descriptions.</li>
        <li>Email photos of their showroom displays to sales@unitedporte.us.</li>
        <li>Pay before orders ship.</li>
        <li>Dealers can use their own freight if they prefer.</li>
      </ul>

      <h2>Opening a dealer account</h2>
      <ol class="steps">
        <li>The dealer fills in the United Porte application form.</li>
        <li>They sign our Terms and Conditions.</li>
        <li>Your manager sets their discount level.</li>
        <li>Orders are entered in 1C with the dealer's prefix and order number.</li>
      </ol>
      ${fact("blue", "Dealer orders in 1C carry the dealer's prefix in the invoice number, so My City Doors order 1549 becomes MCD1549.")}

      <h2>Dealers in 1C</h2>
      <ul class="plain">
        <li>Dealers can enter their own orders in their own 1C database. There is an English video on creating invoices in a dealer account; share it with new dealers.</li>
        <li>Dealers have two stock reports for slabs and sets: they enter the door type, model and size.</li>
        <li>When they pick goods, dealers see how much is already reserved. Their reserves follow the same one-day rule as ours.</li>
        <li>1C problems from a dealer go to ${who("onec")}, with screenshots and the exact steps.</li>
      </ul>

      <h2>Keeping dealers informed</h2>
      <ul class="plain">
        <li><b>Promotions:</b> when a sale starts, tell your dealers the same day. Their dealer discount applies on top of the promo price unless the notice says otherwise.</li>
        <li><b>Busy season:</b> remind dealers that lead times and shipping can stretch by a week or two, and pass on the official notices.</li>
        <li><b>New products and price changes:</b> forward them, and make sure the dealer's showroom labels match.</li>
        <li><b>Damaged or display doors on sale:</b> dealers and their sub-dealers are often the best buyers.</li>
      </ul>

      <h2>Supporting a dealer's showroom</h2>
      <ul class="plain">
        <li><b>Branding:</b> showrooms follow our decoration guidelines and get the same branded items, so every United Porte showroom looks alike.</li>
        <li><b>Grand opening:</b> we help plan the event: invitations, social media, local advertising, a guest list and a photo shoot. During the event, the dealer gets an extra 7.5% commission on top of their regular discount for 5 days.</li>
        <li><b>After opening:</b> help the dealer follow up every lead from the event, collect Google reviews, and keep display photos current.</li>
      </ul>

      <h2>Partnership formats</h2>
      <p>Businesses that want to open their own United Porte store can join the partnership program.</p>
      <div class="tablewrap"><table><thead><tr><th>Format</th><th>Size</th><th>Products</th><th>Investment</th><th>Opening time</th></tr></thead><tbody>
        <tr><td>Mini</td><td class="num">377–538 sq ft</td><td>Interior and exterior doors</td><td class="num">from $50,000</td><td>1.5–2 months</td></tr>
        <tr><td>Classic</td><td class="num">646–861 sq ft</td><td>Doors plus kitchen or bathroom</td><td class="num">from $75,000</td><td>2–3 months</td></tr>
        <tr><td>Exclusive</td><td class="num">861–1,292 sq ft</td><td>Doors, kitchen, bathroom, windows</td><td class="num">from $100,000</td><td>3–4 months</td></tr>
      </tbody></table></div>
      <p>Partners get store design, software, training, sales scripts, marketing support and an online store.</p>

      <h2>Handling dealer escalations</h2>
      <ul class="plain">
        <li>Stay factual and polite. Answer in writing.</li>
        <li>Check the terms before you reply: payment, 48-hour inspection, restocking, storage.</li>
        <li>Do not promise exceptions yourself. Discounts, waivers and releases of held orders go to ${who("approvals")}.</li>
        <li>Time-barred damage claims: the dealer pays at least half of the reshipping.</li>
        <li>Keep every email; they are your record.</li>
      </ul>
      ${fact("orange", "Partners in the partnership program get a closed group chat with the company founder, along with a hotline and regular partner meetings.")}

<h2>Dealer order checklist</h2>
      ${tasks("m14c", [
        "Dealer prefix and their order number in the incoming number.",
        "End customer's name and phone for delivery messages.",
        "Delivery to the dealer's showroom or the end customer, or pick-up.",
        "Every door: size, opening type, swing, finish, handle and lock function.",
        "Cuts written as the exact slab size in the works comments.",
        "Dealer discount applied; shipping not discounted.",
        "Payment received before release.",
        "Times given as estimates, and the 48-hour inspection rule passed on."
      ])}

      <h2>Common dealer questions</h2>
      <div class="cases">
        <details><summary>"Can you ship before we pay? The customer pays us next week."</summary><p>No. Dealer orders ship after payment. Exceptions only with approval from ${who("approvals")}.</p></details>
        <details><summary>"Our customer's door arrived damaged two weeks ago."</summary><p>Damage is judged against the 48 hours. Ask for photos and the delivery receipt, explain the rule, and see what ops can offer.</p></details>
        <details><summary>"Can we use our own truck?"</summary><p>Yes, dealers can arrange their own freight. Agree the pick-up time with the warehouse.</p></details>
        <details><summary>"Why is our price different from last month?"</summary><p>Prices change, and dealer pricing depends on the account's level and purchase volume. Check the current level with your manager.</p></details>
      </div>
      <h2>Hands-on tasks</h2>
      ${tasks("m14", [
        "Look at one dealer invoice in 1C and find the prefix and discount.",
        "Read the dealer section of our Terms of Sale.",
        "Role-play a dealer asking to ship before paying, and answer by the rules.",
        "Mark each showroom in Module 1 as corporate or dealer-operated without looking, then check.",
        "Ask your manager which dealers have a liaison, and who it is.",
        "Watch the dealer 1C invoice video so you can walk a dealer through it."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "Where does dealer pricing come from?", o: ["The website price", "The discount set for the account, applied on the invoice", "Whatever the dealer asks", "The installer"], a: 1, why: "Dealer pricing is applied after the fact, never worked out from the website." },
        { q: "A product is on promo. Does a dealer get their discount on top?", o: ["Yes", "No", "Only on exterior", "Only in zone A"], a: 0, why: "A dealer discount applies on top of the promo price." },
        { q: "What must a dealer use in their advertising?", o: ["Their own model names", "The United Porte name and our model names", "No names", "Factory names"], a: 1, why: "Dealers must advertise under the United Porte trademark with our model names." },
        { q: "A dealer with unpaid invoices wants an order released. Who decides?", o: ["You", whoText("approvals"), "The driver", "The warehouse"], a: 1, why: "Releasing held orders needs approval from " + whoText("approvals") + "." },
        { q: "What does a new dealer need to open an account?", o: ["Just an email", "The application form and signed Terms and Conditions", "A website", "A showroom"], a: 1, why: "Application form plus signed T&C." },
        { q: "What is the smallest partnership store format?", o: ["Classic", "Exclusive", "Mini", "Micro"], a: 2, why: "Mini: 377 to 538 sq ft, from $50,000." },
        { q: "Which of these showrooms is dealer-operated?", o: ["Staten Island", "Port Jervis", "San Jose", "Richmond, TX"], a: 1, why: "New York and New Jersey showrooms are corporate, except Port Jervis." },
        { q: "Which showrooms are run by the corporate office?", o: ["Every branded showroom", "New York and New Jersey (except Port Jervis), California and Texas", "Only Bayonne", "Florida and Illinois"], a: 1, why: "Every other showroom, and every unbranded store, is dealer-operated." },
        { q: "What does a dealer liaison do?", o: ["Sets the dealer's discount", "Takes the dealer's orders and helps them work with the company", "Delivers the doors", "Approves restocking waivers"], a: 1, why: "A liaison is the dealer's main contact. Discounts and waivers still go to " + whoText("approvals") + "." },
        { q: "What extra support does a dealer get for a grand opening?", o: ["Free doors", "An extra 7.5% commission for 5 days from the event", "Free shipping for a year", "Nothing"], a: 1, why: "It's on top of their regular discount, for 5 days." },
        { q: "A promotion starts today. What do you do for your dealers?", o: ["Nothing", "Tell them the same day; their discount applies on top of the promo price", "Wait for them to ask", "Raise their prices"], a: 1, why: "Dealers buy more when they hear first." },
        { q: "Where can a dealer check available slabs and sets?", o: ["Only by calling", "In the dealer stock reports in their 1C", "On Instagram", "Nowhere"], a: 1, why: "Two reports, by door type, model and size." },
        { q: "A dealer's end customer reports damage two weeks after delivery. What applies?", o: ["Full replacement", "The 48-hour rule; ask for photos and the receipt", "Nothing can be done ever", "The dealer gets a new account"], a: 1, why: "Damage is judged against 48 hours." }
      ])}
      ${completeBox("m14")}${pager("m14")}`;
  };

