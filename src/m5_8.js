  PAGES.m5 = function () {
    return `<p class="eyebrow">Part B · Module 5</p><h1>Pricing and quoting</h1>
      <div class="meta"><span><b>Time</b> about 65 min</span><span><b>Ends with</b> 12-question quiz</span></div>
      <p class="lead">How a quote is built, what changes the price, delivery and installation rates, the discount rules, and the mistakes that cost money.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Build a full quote line by line.</li>
        <li>Explain what makes a door cost more.</li>
        <li>Price delivery by zone and installation by job type.</li>
        <li>Apply promos and discounts correctly, and know when you need approval.</li>
        <li>Check a quote before it goes out and avoid the common pricing mistakes.</li></ul></div>

      <h2>How a quote is built</h2>
      <ol class="steps">
        <li><b>Door price</b> for the exact size, from the product page.</li>
        <li><b>Options</b>: handle, lock, hinges, moldings, extensions and other upgrades.</li>
        <li><b>Services</b>: measurement, custom size, assembly, installation.</li>
        <li><b>Delivery</b> by zone and item type.</li>
        <li><b>Tax.</b> A dealer discount, if any, is applied after, separately.</li>
      </ol>
      <div class="rule"><strong>Promo prices</strong><p>Sale and promo prices apply to the door only. Options and services are never discounted by a promo. Website promos are for end customers, not dealers.</p></div>

      <h2>What changes the door price</h2>
      <div class="tablewrap"><table><thead><tr><th>Factor</th><th>Effect</th></tr></thead><tbody>
        <tr><td>Width</td><td>On most interior doors, 18 to 36 in. is one price. 42 in. costs more.</td></tr>
        <tr><td>Height</td><td>84 in. is about 5% more than 80 in. 96 in. is about 24% more.</td></tr>
        <tr><td>Opening type</td><td>The same design costs more as a hidden, pocket or double door than as a single swing.</td></tr>
        <tr><td>Custom size</td><td>+$75 to cut a standard or pocket door, +$150 for a hidden door.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Old quotes</strong><p>Prices change. Re-check any quote older than a few weeks before the customer pays, especially on exterior doors.</p></div>
      ${fact("orange", "The website price on every product page updates live as the customer adds options. The box 'What's included in price?' shows exactly what they are paying for.")}

      <h2>Delivery</h2>
      <p>Most orders are delivered by <b>UPL Logistics</b>, United Porte's own delivery service. The order travels with other customers' orders on a scheduled route with several stops. Some orders go with a partner freight carrier, and small parcels ship by UPS. The final delivery cost shows in the customer's cart.</p>
      <h3>Delivery rates and times</h3>
      <p>Prices for single doors and sidelites. Times are business days after the order leaves, and they are estimates. Manhattan is always billed at the "All other states" rate.</p>
      <div class="tablewrap"><table><thead><tr><th>Zone</th><th>States</th><th>Time (estimate)</th><th>1 item</th><th>2 items</th><th>3 items</th></tr></thead><tbody>
        <tr><td>A</td><td>NJ, NY, CT</td><td class="num">2–7 days</td><td class="num">$99</td><td class="num">$199</td><td class="num">$249</td></tr>
        <tr><td>B</td><td>PA, IN, IL, MI, OH, FL</td><td class="num">5–7 days</td><td class="num">$99</td><td class="num">$189</td><td class="num">$249</td></tr>
        <tr><td>C</td><td>CA</td><td class="num">15–21 days</td><td class="num">$169</td><td class="num">$260</td><td class="num">$330</td></tr>
        <tr><td>C</td><td>All other states, and Manhattan</td><td class="num">2–21 days</td><td class="num">$169</td><td class="num">$260</td><td class="num">$330</td></tr>
      </tbody></table></div>
      <div class="tablewrap"><table><thead><tr><th>Other items</th><th>Zone</th><th>1 item</th><th>2 items</th><th>3 items</th></tr></thead><tbody>
        <tr><td>Double door, patio, double bi-fold</td><td>A, B</td><td class="num">$199</td><td class="num">$299</td><td class="num">$399</td></tr>
        <tr><td></td><td>C</td><td class="num">$260</td><td class="num">$400</td><td class="num">$500</td></tr>
        <tr><td>Handles, hinges, locks</td><td>All</td><td class="num">$10</td><td class="num">$15</td><td class="num">$20</td></tr>
        <tr><td>Windows and small panels</td><td>All</td><td class="num">$0</td><td class="num">$0</td><td class="num">$0</td></tr>
      </tbody></table></div>
      <p><b>Tracking:</b> for UPL Logistics deliveries the customer gets emails with a tracking link and estimated delivery dates. Those dates can change with weather, road conditions or traffic. Customers can always ask support or their sales rep for the latest date.</p>
      ${busy()}
      <p>More than 3 doors: the 3-door price, plus $50 for each extra single door or $100 for each extra double. Shipping is never discounted.</p>

      <h2>Installation rates</h2>
      <div class="rule"><strong>These are base prices</strong><p>Every installation price below is a starting price. The final price can change with each job: the condition of the walls and opening, removing old doors, stairs and access, travel distance, and any extra work. Confirm the final price with ${who("repairs")} before you promise a total to the customer.</p></div>
      <h3>Interior doors (starting prices)</h3>
      <div class="tablewrap"><table><thead><tr><th>Door</th><th>1 door, 80–84 in.</th><th>2+ doors, 80–84 in.</th></tr></thead><tbody>
        <tr><td>Single swing</td><td class="num">$320</td><td class="num">$220 each</td></tr>
        <tr><td>Double swing</td><td class="num">$450</td><td class="num">$350 each</td></tr>
        <tr><td>Hidden</td><td class="num">$350</td><td class="num">$250 each</td></tr>
        <tr><td>Single barn or pocket</td><td class="num">$400</td><td class="num">$300 each</td></tr>
        <tr><td>Double barn, bypass or pocket</td><td class="num">$500</td><td class="num">$400 each</td></tr>
      </tbody></table></div>
      <p>96 in. doors cost more; Manhattan has its own column. Check the full list on the installation price page.</p>
      <h3>Exterior doors</h3>
      <div class="rule"><strong>Always ask first</strong><p>Is it new construction (no old door) or a replacement? Replacement includes taking out the old door and doing the trims. Most jobs are replacements.</p></div>
      <div class="tablewrap"><table><thead><tr><th>Door</th><th>New construction</th><th>Replacement</th></tr></thead><tbody>
        <tr><td>Exterior single</td><td class="num">$650</td><td class="num">$850</td></tr>
        <tr><td>Exterior double</td><td class="num">$950</td><td class="num">$1,100</td></tr>
        <tr><td>PVC single</td><td class="num">$500</td><td class="num">$700</td></tr>
        <tr><td>Patio double</td><td class="num">$1,000</td><td class="num">$1,200</td></tr>
        <tr><td>Each sidelite or transom</td><td class="num">$200</td><td class="num">$200</td></tr>
      </tbody></table></div>
      <h3>Add-ons and discounts</h3>
      <ul class="plain">
        <li>Demolition of an old interior door: +$20. Extension labor: +$20. Passage frame: +$120.</li>
        <li>Technician call-out fee: $100. For a single door it is included in the total.</li>
        <li>More than a 2-hour drive from an installer: only for 5 doors or more.</li>
        <li>Quantity discounts on installation: 10–20 doors 5%, 20–30 doors 8%, 30–40 doors 10%, 40–50 doors 12%.</li>
        <li>Door assembly ($99) is included automatically when installation is booked.</li>
      </ul>

      <h2>Worked example</h2>
      <p>Two 32 x 80 in. swing doors with privacy locks, delivered and installed in Brooklyn (zone A):</p>
      <div class="tablewrap"><table><thead><tr><th>Line</th><th>Amount</th></tr></thead><tbody>
        <tr><td>2 doors at the product page price, with the privacy lock option</td><td class="num">2 x door price</td></tr>
        <tr><td>Pre-cut for handle and lock, 2 single doors</td><td class="num">2 x $50</td></tr>
        <tr><td>Delivery, 2 single doors, zone A</td><td class="num">$199</td></tr>
        <tr><td>Installation, 2+ doors at 80 in. (base price)</td><td class="num">2 x $220</td></tr>
        <tr><td>Sales tax</td><td class="num">by address</td></tr>
      </tbody></table></div>

      <h3>Example 2: exterior replacement</h3>
      <p>One 36 x 80 in. exterior door with two sidelites, replacing an old door in Chicago (zone B):</p>
      <div class="tablewrap"><table><thead><tr><th>Line</th><th>Amount</th></tr></thead><tbody>
        <tr><td>Door with two sidelites at the product page price</td><td class="num">door price</td></tr>
        <tr><td>Delivery: a door with two sidelites is priced as a double, zone B</td><td class="num">$199</td></tr>
        <tr><td>Installation, exterior single, replacement (base price)</td><td class="num">$850</td></tr>
        <tr><td>Installation, 2 sidelites (base price)</td><td class="num">2 x $200</td></tr>
        <tr><td>Sales tax</td><td class="num">by address</td></tr>
      </tbody></table></div>
      <p>Base installation total: $1,250. Remind the customer about the canopy, and offer the free climatic drop seal.</p>

      <h2>Discounts and payment options</h2>
      <ul class="plain">
        <li>Discounts above the standard level need approval from ${who("approvals")}.</li>
        <li>Dealer pricing is applied after the quote, never worked out from the website. See Module 14.</li>
        <li>Affirm financing is available on website checkout.</li>
      </ul>
      ${fact("green", "Installation gets cheaper per door as the job grows: a 40-door project gets 12% off the installation price.")}

      <h2>Check the quote before you send it</h2>
      ${tasks("m5q", [
        "Exact size for every door, and the opening type (swing, pocket, barn, hidden).",
        "Swing direction for every door, and the active leaf on double doors.",
        "Finish, handle and lock function for every door, and the pre-cut if they want it.",
        "Wall thickness checked. Extension added as two lines (material and labor) if the wall is 5 1/2 in. or more.",
        "Delivery zone from the address. Manhattan uses the All other states rate.",
        "Installation: new construction or replacement, marked as a base price.",
        "Promo applied to the door only. Any extra discount approved.",
        "Lead time written as an estimate."
      ])}

      <h2>Common pricing mistakes</h2>
      <div class="tablewrap"><table><thead><tr><th>Mistake</th><th>What happens</th><th>Avoid it</th></tr></thead><tbody>
        <tr><td>Applying the promo to options and services</td><td>The quote is too low and the difference comes out of the sale</td><td>Promos cover the door only</td></tr>
        <tr><td>Forgetting extension labor</td><td>The installer bills it later and the customer is surprised</td><td>Extensions are always two lines: +$140 material, +$20 labor</td></tr>
        <tr><td>Quoting installation as a final price</td><td>The job needs extra work and the price changes</td><td>Say "base price" and confirm with ${who("repairs")}</td></tr>
        <tr><td>Using the zone A rate for Manhattan</td><td>Delivery is undercharged</td><td>Manhattan is billed at the All other states rate</td></tr>
        <tr><td>Reusing an old quote</td><td>Prices have changed since</td><td>Re-check any quote older than a few weeks</td></tr>
        <tr><td>Pricing a door with two sidelites as a single</td><td>Delivery is undercharged</td><td>It is handled and priced as a double</td></tr>
        <tr><td>No pre-cut on the order</td><td>The door arrives undrilled and the installer cuts on site</td><td>Ask about handles and locks, and add the pre-cut</td></tr>
      </tbody></table></div>

      <h2>What would you do?</h2>
      <p>Think of your answer first, then open each one.</p>
      <div class="cases">
        <details><summary>A customer asks for the promo discount on installation too.</summary><p>Explain kindly that the promo covers the door only; options, services and delivery are never discounted by a promo. If they push for a bigger discount, it needs approval from ${who("approvals")}.</p></details>
        <details><summary>A contractor wants installation for 25 interior doors.</summary><p>25 doors is in the 20–30 range, so installation gets 8% off. Start from the 2+ door base price ($220 each for single swing at 80–84 in.) and confirm the final price with the installer.</p></details>
        <details><summary>The customer's walls are 6 inches thick.</summary><p>That is over 5 1/2 in., so every door needs an extension: +$140 material on the product page and +$20 labor on the installation list, per door.</p></details>
        <details><summary>A customer comes back with a quote from two months ago.</summary><p>Re-check every price before they pay. Prices change, especially on exterior doors. Send an updated quote if anything moved.</p></details>
        <details><summary>A customer orders one door delivered to Manhattan.</summary><p>Manhattan is billed at the All other states rate: $169 for one single door, not $99. Check whether the building needs a Certificate of Insurance.</p></details>
      </div>

<h2>Prices for common extras</h2>
      <p>These are the prices the team uses for extras that aren't always on the website. Prices change, so check 1C before quoting.</p>
      <div class="tablewrap"><table><thead><tr><th>Extra</th><th>Price (check 1C)</th></tr></thead><tbody>
        <tr><td>Concealed automatic bottom seal</td><td class="num">$99 (item and work)</td></tr>
        <tr><td>Magnetic floor stopper</td><td class="num">$25 + $25 work</td></tr>
        <tr><td>Magnetic lock</td><td class="num">$45 ($55 gold)</td></tr>
        <tr><td>Striker</td><td class="num">$50</td></tr>
        <tr><td>Keypad</td><td class="num">$50, or $100 wired</td></tr>
        <tr><td>Smart or fingerprint lock</td><td class="num">$449, installation from $250</td></tr>
        <tr><td>Hidden barn hardware</td><td class="num">$200 per door</td></tr>
        <tr><td>Bifold hardware set</td><td class="num">$90</td></tr>
        <tr><td>Extra packaging for long trips</td><td class="num">$50 per door</td></tr>
        <tr><td>Finish samples</td><td class="num">Free, $10 delivery</td></tr>
        <tr><td>Hardware color swap after delivery</td><td class="num">$50 + $30 shipping</td></tr>
        <tr><td>Custom film on an exterior door</td><td class="num">about $450 single, $675 double</td></tr>
      </tbody></table></div>

      <h2>Delivery extras</h2>
      <div class="tablewrap"><table><thead><tr><th>Situation</th><th>Cost</th></tr></thead><tbody>
        <tr><td>Inside or upstairs delivery</td><td>About $10 per slab per floor</td></tr>
        <tr><td>Lift gate (freight carrier)</td><td>Extra; ask ops</td></tr>
        <tr><td>Parcel 96 in. or longer</td><td>About $150 more by UPS</td></tr>
        <tr><td>Large bulk orders</td><td>Ops can quote a per-door rate</td></tr>
      </tbody></table></div>

      <h2>Pricing a custom order</h2>
      <ul class="plain">
        <li>A custom size or design is priced from a factory quote. The extra cost depends on the model; get the quote from ${who("ops")} before you promise a price.</li>
        <li>Custom items are not in 1C. Ops enters a similar stock door, describes the real item in the comments, and sets the right price.</li>
        <li>Custom orders start with a deposit; the rest is paid before delivery. Confirm the deposit with ops.</li>
        <li>Custom orders are never returnable. Get every detail confirmed in writing.</li>
      </ul>
      <h2>Hands-on tasks</h2>
      ${tasks("m5", [
        "Price one interior door at 80, 84 and 96 in. on the website and note the difference.",
        "Find the delivery price for 2 single doors to Chicago and to Dallas.",
        "Build a full quote for 3 swing doors installed in Queens and check it with your trainer.",
        "Ask an exterior door customer (or role-play): new construction or replacement?",
        "Price Example 2 on this page with a real exterior door from the website.",
        "Run the quote checklist on one of your real quotes before it goes out.",
        "Price three extras from the table in 1C and note any that changed."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "A door is on promo. Does the promo apply to the concealed hinges the customer adds?", o: ["Yes", "No, promos apply to the door only", "Only on weekends", "Only for dealers"], a: 1, why: "Promo prices cover the base product only. Options and services are never discounted by a promo." },
        { q: "Delivery of 1 single door to Manhattan uses which zone?", o: ["A", "B", "C, the all-other-states rate", "It is free"], a: 2, why: "Manhattan is always billed at the zone C rate." },
        { q: "How much is delivery for 2 single doors in zone A?", o: ["$99", "$189", "$199", "$260"], a: 2, why: "Zone A: $99 for 1, $199 for 2, $249 for 3." },
        { q: "An exterior replacement single door. Base installation price?", o: ["$650", "$850", "$500", "$320"], a: 1, why: "Replacement is $850 and includes taking out the old door and doing the trims. New construction is $650." },
        { q: "Roughly how much more is a 96 in. door than the same door at 80 in.?", o: ["The same", "About 5%", "About 24%", "Double"], a: 2, why: "84 in. is about 5% more; 96 in. about 24% more." },
        { q: "A customer asks for a bigger discount than standard. Who approves it?", o: ["You", whoText("approvals"), "The installer", "Nobody, just give it"], a: 1, why: "Discounts above standard need approval from " + whoText("approvals") + "." },
        { q: "Can shipping be discounted for a dealer?", o: ["Yes, with the dealer discount", "No, shipping is never discounted", "Only in zone A", "Only on expedited shipping"], a: 1, why: "Shipping is never discounted." },
        { q: "A contractor wants 25 doors installed. What installation discount applies?", o: ["None", "5%", "8%", "12%"], a: 2, why: "20–30 doors: 8%. 10–20 is 5%, 30–40 is 10%, 40–50 is 12%." },
        { q: "The walls are 6 in. thick. What goes on the quote for each door?", o: ["Nothing extra", "Extension material +$140 and extension labor +$20", "Only extension labor", "A thicker door"], a: 1, why: "At 5 1/2 in. and over, every door needs an extension, quoted as two lines." },
        { q: "An exterior single door with two sidelites, replacement. Base installation total?", o: ["$850", "$1,050", "$1,250", "$650"], a: 2, why: "$850 for the door plus $200 for each sidelite." },
        { q: "A customer wants a smart lock on the front door. What do you quote?", o: ["Nothing extra", "The lock (about $449) plus installation from $250", "$50", "Free"], a: 1, why: "Fitting a smart lock is a separate job from installing the door." },
        { q: "Where does a custom order's price come from?", o: ["The website", "A factory quote through ops", "Any number you choose", "Last year's invoice"], a: 1, why: "Custom pricing depends on the model; get the factory quote." }
      ])}
      ${completeBox("m5")}${pager("m5")}`;
  };

  PAGES.m6 = function () {
    return `<p class="eyebrow">Part B · Module 6</p><h1>Lead times and expectations</h1>
      <div class="meta"><span><b>Time</b> about 50 min</span><span><b>Ends with</b> 11-question quiz</span></div>
      <p class="lead">How long things really take, how to work out which lead time applies, what slows orders down, and how to give customers dates you can keep.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Quote the right lead time for stock, custom, windows and cut doors.</li>
        <li>Explain delivery times by state.</li>
        <li>Work out which lead time applies to any order.</li>
        <li>Spot the orders that need a check before you promise a date.</li>
        <li>Tell a customer about a delay clearly and honestly.</li></ul></div>

      <h2>Lead times to quote</h2>
      <div class="tablewrap"><table><thead><tr><th>Order</th><th>Quote this</th></tr></thead><tbody>
        <tr><td>In-stock doors, delivered</td><td>Depends on the state: NJ, NY, CT 2 to 7 business days; PA, IN, IL, MI, OH, FL 5 to 7; California 15 to 21; other states 2 to 21</td></tr>
        <tr><td>Custom size (stock door cut down)</td><td>1 to 5 business days for the cut</td></tr>
        <tr><td>Custom orders from the factory</td><td>3 to 4 months</td></tr>
        <tr><td>Windows</td><td>12 to 16 weeks</td></tr>
        <tr><td>Showroom pick-up, in stock</td><td>Same day; add 2 to 3 business days if the order has cuts or other work, and 5 business days in peak season</td></tr>
        <tr><td>Out of stock</td><td>We give an estimated restock date within 2 to 3 business days</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Custom orders</strong><p>Always quote 3 to 4 months, even when the website shows a shorter range. On sizes that are not standard, the website can show "1 to 10 business days" for something that is really a custom order. Check with ops first.</p></div>
      ${busy()}

      <h2>Which lead time applies?</h2>
      <p>Work through these in order for every door on the order. The slowest door sets the date.</p>
      <ol class="steps">
        <li><b>In stock in the exact size?</b> Use the delivery time for the customer's state, or same-day pick-up.</li>
        <li><b>Can a stock door be cut down to the size?</b> Add 1 to 5 business days for the cut, then delivery.</li>
        <li><b>Neither?</b> It is a custom order: quote 3 to 4 months.</li>
        <li><b>Cuts, pre-cuts or other work on the door?</b> Add 2 to 3 business days, or 5 in peak season.</li>
        <li><b>Windows on the order?</b> 12 to 16 weeks, separate from the doors.</li>
      </ol>

      <h2>Shipping time once it leaves</h2>
      <p>These are the website's delivery estimates for UPL Logistics, in business days.</p>
      <div class="tablewrap"><table><thead><tr><th>Destination</th><th>Time (estimate)</th></tr></thead><tbody>
        <tr><td>NJ, NY, CT</td><td>2 to 7 business days</td></tr>
        <tr><td>PA, IN, IL, MI, OH, FL</td><td>5 to 7 business days</td></tr>
        <tr><td>California</td><td>15 to 21 business days. We have few drivers there and many orders.</td></tr>
        <tr><td>All other states</td><td>2 to 21 business days</td></tr>
      </tbody></table></div>
      ${fact("blue", "Our doors cross the Atlantic by sea from the factories in Europe. Air freight is possible for about $2,700, and it is the only real way to beat the 3 to 4 month custom wait.")}

      <h2>What slows orders down</h2>
      <ul class="plain">
        <li><b>The production queue.</b> Dates from ops are expectations, not promises. When the queue is long, sellers get a notice.</li>
        <li><b>Smart-lock and fingerprint precuts.</b> One technician does them. Check the queue with ${who("smartlocks")} before you promise a date.</li>
        <li><b>Containers.</b> Arrival dates for containers from Europe often slip by weeks.</li>
        <li><b>Regional routes.</b> Truck routes close, usually in the morning. Orders that miss the route slip 3 to 5 days.</li>
        <li><b>Split stock.</b> A door in one warehouse with sidelites in another can add days.</li>
      </ul>
      <div class="rule"><strong>Route dates</strong><p>Do not give customers truck route dates. They change often. Give a range, and update the customer when it moves.</p></div>

      <h2>When a customer needs it faster</h2>
      <ul class="plain">
        <li>Upgrade to a freight carrier on a pallet.</li>
        <li>Ship the hardware ahead by UPS, separately from the door.</li>
        <li>Orders with no precuts can sometimes join the Saturday route for Monday or Tuesday delivery.</li>
        <li>Offer an in-stock model or a stock door cut to size instead of a custom order.</li>
      </ul>
      ${fact("orange", "Bulk orders can beat the factory wait: 47 doors cut down from a stocked 96 in. size took about 3 weeks instead of 4 months.")}

      <h2>How to give a date</h2>
      <div class="tablewrap"><table><thead><tr><th>Don't say</th><th>Say</th></tr></thead><tbody>
        <tr><td>"It will be there Friday."</td><td>"It usually arrives 5 to 7 business days after it ships. I'll message you when it leaves our warehouse."</td></tr>
        <tr><td>"Custom is about 6 weeks."</td><td>"Custom orders take 3 to 4 months from the factory."</td></tr>
        <tr><td>"The truck comes Tuesday."</td><td>"You'll get a tracking email with the estimated date. Weather and traffic can move it."</td></tr>
        <tr><td>"No problem, we can rush it."</td><td>"Let me check what's in stock in your size; that's the fastest option."</td></tr>
      </tbody></table></div>
      <p>For the latest stock, ETAs and production status, ask ${who("ops")}.</p>

      <h2>Telling a customer about a delay</h2>
      <p>Tell the truth early. Customers forgive a delay; they do not forgive a surprise.</p>
      <div class="code"><strong>Sample message</strong><p>Hi [Name], I want to update you on your order [number]. It is now expected to [ship / arrive] between [date] and [date], later than we first planned because [short reason]. I will message you as soon as it leaves our warehouse. I am sorry for the wait, and I am here if you have any questions.</p></div>

      <h2>What would you do?</h2>
      <p>Think of your answer first, then open each one.</p>
      <div class="cases">
        <details><summary>The model the customer wants is custom only, but they need it in 3 weeks.</summary><p>Be honest: custom orders take 3 to 4 months. Offer an in-stock model in a similar style, or a stock door cut to size (1 to 5 business days plus delivery).</p></details>
        <details><summary>A custom order's container is running two weeks late.</summary><p>Tell the customer as soon as you know, with a new range and the reason. Don't wait until the original date has passed. Use the delay message below as a template.</p></details>
        <details><summary>An order with fingerprint-lock precuts must ship this week.</summary><p>One technician does those precuts. Check the queue with ${who("smartlocks")} before you promise anything, and give the customer a range.</p></details>
        <details><summary>The order missed this morning's route.</summary><p>Expect a slip of 3 to 5 days. Tell the customer the same day and give the new range.</p></details>
        <details><summary>A customer wants pick-up tomorrow, but the doors need cuts and it's peak season.</summary><p>Cuts add 2 to 3 business days, and 5 in peak season. Offer a realistic pick-up window instead of tomorrow.</p></details>
      </div>

<h2>How long work on the door takes</h2>
      <p>Work on the door happens in our production before shipping. These are typical times from real orders; all are estimates.</p>
      <div class="tablewrap"><table><thead><tr><th>Work</th><th>Typical time (estimate)</th></tr></thead><tbody>
        <tr><td>Cutting a single door to size</td><td>1 to 5 business days</td></tr>
        <tr><td>Cutting about 16 doors</td><td>4 to 5 business days</td></tr>
        <tr><td>Concealed-hinge cutouts for about 13 doors</td><td>5 to 6 business days</td></tr>
        <tr><td>Prehanging (assembling) 4 doors</td><td>2 to 3 business days</td></tr>
        <tr><td>One hidden door</td><td>4 to 5 business days</td></tr>
        <tr><td>Smart or fingerprint lock precuts</td><td>Depends on the technician's queue; check with ${who("smartlocks")}</td></tr>
        <tr><td>Rework on a returned door</td><td>5 to 7 business days after it comes back</td></tr>
        <tr><td>Extra packaging</td><td>Adds 2 to 3 business days</td></tr>
      </tbody></table></div>

      <h2>Busy season</h2>
      <ul class="plain">
        <li>The weeks from November to the end of December are the busiest of the year. Production and delivery take longer.</li>
        <li>Holiday weekends bring promotions and more orders at once.</li>
        <li>Tell customers early, and remind dealers that delays are normal in high season.</li>
      </ul>

      <h2>A faster route for big orders</h2>
      <p>When a model isn't in stock in the size a contractor needs, a larger stock door cut down is often far faster than a factory order: a large job can take weeks instead of months. Ask ops whether it's possible for that model.</p>
      <h2>Hands-on tasks</h2>
      ${tasks("m6", [
        "Ask ops how long the production queue is this week.",
        "Find one in-stock and one custom-order door on the website and compare the dates shown.",
        "Write a delay message for a custom order that slipped by 2 weeks and have your trainer review it.",
        "Work out the lead time for a practice order with one stock door, one cut door and one window, using the steps above.",
        "Rewrite three \"Don't say\" dates from your own past messages using the \"Say\" style.",
        "Ask production how long the current queue is for cuts, and compare it to the table."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "What lead time do you quote for a custom factory order?", o: ["1 to 10 business days", "3 to 6 weeks", "3 to 4 months", "6 months"], a: 2, why: "Custom orders: always quote 3 to 4 months." },
        { q: "How long do windows take?", o: ["3 to 10 days", "12 to 16 weeks", "1 year", "Same day"], a: 1, why: "Windows are made to order: 12 to 16 weeks." },
        { q: "An in-stock door with no cuts, picked up at the showroom. When?", o: ["Same day", "2 weeks", "3 to 4 months", "Next month"], a: 0, why: "In-stock pick-up is same day. Add 2 to 3 business days if there are cuts or other work, and 5 in peak season. All times are estimates." },
        { q: "A customer in Arizona asks for the truck date. What do you do?", o: ["Give the route date", "Give a realistic range and update them", "Promise next week", "Tell them to call the driver"], a: 1, why: "Route dates change often, and Arizona waits behind California. Give a range and keep them updated." },
        { q: "The website shows 1 to 10 business days on a non-standard size. What do you do?", o: ["Trust it", "Check with ops; it may be a custom order", "Add one week", "Cancel"], a: 1, why: "The badge can be wrong on non-standard sizes." },
        { q: "What is the only real way to beat the custom order wait?", o: ["Calling the factory", "Air freight from the factory", "Paying cash", "Ordering on the website"], a: 1, why: "Air freight, about $2,700, is the only real way to beat 3 to 4 months." },
        { q: "An order has one stock door and one custom door. Which sets the date?", o: ["The stock door", "The custom door, because the slowest item sets the date", "Whichever ships first", "Neither"], a: 1, why: "Work out each door; the slowest one sets the date." },
        { q: "An order missed this morning's route. What should you expect?", o: ["No change", "A slip of 3 to 5 days", "A slip of a month", "Same-day delivery"], a: 1, why: "Orders that miss the route slip 3 to 5 days. Tell the customer the same day." },
        { q: "Which is the better way to give a delivery date?", o: ["It will be there Friday", "It usually arrives 5 to 7 business days after it ships; I'll message you when it leaves", "The truck comes Tuesday", "No idea"], a: 1, why: "Give a range, say it is an estimate, and promise an update." },
        { q: "A contractor needs 40 doors in a size we don't stock. A faster option than a 3\u20134 month custom order?", o: ["None", "Cutting larger stock doors down, if the model allows", "Air-drying", "Using exterior doors"], a: 1, why: "Cutting stock doors is often weeks instead of months." },
        { q: "Which months are the busiest?", o: ["January and February", "November to the end of December", "July only", "There is no busy season"], a: 1, why: "Production and delivery take longer then." }
      ])}
      ${completeBox("m6")}${pager("m6")}`;
  };

  PAGES.m7 = function () {
    return `<p class="eyebrow">Part B · Module 7</p><h1>Customers and channels</h1>
      <div class="meta"><span><b>Time</b> about 60 min</span><span><b>Ends with</b> 12-question quiz</span></div>
      <p class="lead">Who buys from us, what each type of customer needs, the questions to ask on the first contact, how to handle each way customers reach us, and how to follow up until the order is placed.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Recognize each customer type in the first few minutes.</li>
        <li>Ask the right first-contact questions and know what to send after.</li>
        <li>Handle showroom, phone, chat, email and video-call contacts well.</li>
        <li>Follow up on every open quote on a clear schedule.</li>
        <li>Keep every lead and deal up to date in the CRM.</li>
        <li>Recognize a trade account and treat it as one.</li></ul></div>

      <h2>Our customers at a glance</h2>
      <div class="tablewrap"><table><thead><tr><th>Customer</th><th>Cares most about</th><th>Ask</th><th>Send after</th></tr></thead><tbody>
        <tr><td>Homeowner</td><td>Look, fit, price, getting it installed</td><td>Which rooms? How many doors? Who will install? When do you need them?</td><td>Quote with installation, photos, measurement offer</td></tr>
        <tr><td>Contractor or builder</td><td>Price per door, stock, delivery to the site, no surprises</td><td>How many openings? Wall thickness? Delivery address and date? New construction or replacement?</td><td>Full quote with quantities, lead times and spec notes</td></tr>
        <tr><td>Designer or architect</td><td>A specific look, finishes, details</td><td>What style? Hidden or framed? Hardware finish? Project timeline?</td><td>Catalogs, finish samples, spec details</td></tr>
        <tr><td>Dealer</td><td>Dealer price, fast answers, stock</td><td>Order number, end customer details, delivery or pick-up?</td><td>Dealer invoice (Module 9)</td></tr>
        <tr><td>Commercial buyer</td><td>Meeting the spec, paperwork, deadlines</td><td>Required specs, quantities, delivery location, deadline</td><td>Written quote, spec sheets</td></tr>
      </tbody></table></div>

      <h2>Customer profiles</h2>
      <div class="profiles">
        <div class="pcard"><h3>Homeowner</h3>
          <p class="pwho">Remodeling a home, usually a few doors to a whole floor. Often a first-time buyer of European doors.</p>
          <dl><dt>Usually buys</dt><dd>Interior swing, pocket and barn doors, a front door, handles, sometimes a vanity or kitchen.</dd>
          <dt>Worries about</dt><dd>Will it fit? Will it look right? Who installs it? How long will it take?</dd>
          <dt>What wins them</dt><dd>Free design consultation, the AI room preview, free finish samples, $75 measurement, our installation, Affirm financing on the website.</dd>
          <dt>Watch out for</dt><dd>Measurements taken from the old door instead of the opening, thick walls that need extensions, expecting a fixed delivery day.</dd></dl></div>
        <div class="pcard"><h3>Contractor or builder</h3>
          <p class="pwho">Builds or renovates for clients. Buys for many openings at once and comes back job after job.</p>
          <dl><dt>Usually buys</dt><dd>Many interior doors in standard sizes, exterior doors, hardware in bulk.</dd>
          <dt>Worries about</dt><dd>Price per door, stock on hand, delivery on the job date, getting every opening right.</dd>
          <dt>What wins them</dt><dd>Fast written quotes, in-stock models, assembled doors ($99) to save install time, installation discounts from 10 doors, a trade account discount, a reliable contact.</dd>
          <dt>Watch out for</dt><dd>Ask for their <b>door schedule</b>: a list of every opening with size, swing and wall thickness. Confirm swings and active leaves in writing. Check whether the building needs a Certificate of Insurance for delivery.</dd></dl></div>
        <div class="pcard"><h3>Designer or architect</h3>
          <p class="pwho">Specifies doors for a client's project. Cares about the look, the details and the timeline.</p>
          <dl><dt>Usually buys</dt><dd>Hidden and frameless doors, pivot doors, custom finishes, matching baseboards and hardware.</dd>
          <dt>Worries about</dt><dd>Exact finish, matching paint (RAL codes), clean details, lead times that fit the project.</dd>
          <dt>What wins them</dt><dd>PDF catalogs, finish samples, spec details, an honest 3 to 4 month timeline for custom orders.</dd>
          <dt>Watch out for</dt><dd>Requests we cannot make (arched doors, 1 3/4 in. thickness, custom handle positions). Say no early and offer an alternative.</dd></dl></div>
        <div class="pcard"><h3>Dealer</h3>
          <p class="pwho">A store that resells our doors to its own customers.</p>
          <dl><dt>Usually buys</dt><dd>Repeat orders for their customers, often with cuts and options.</dd>
          <dt>Worries about</dt><dd>Their dealer price, stock, speed and getting the details right for their customer.</dd>
          <dt>What wins them</dt><dd>Quick, accurate invoices with their order number, clear lead times, consistent answers.</dd>
          <dt>Watch out for</dt><dd>Dealer pricing comes from the account, never the website. Orders ship only after payment. Exceptions go to ${who("approvals")}. See Module 14.</dd></dl></div>
        <div class="pcard"><h3>Commercial buyer</h3>
          <p class="pwho">Offices, stores, property managers. Buys through written quotes and purchase orders.</p>
          <dl><dt>Usually buys</dt><dd>Larger quantities, fire-rated doors, exterior doors, sometimes windows.</dd>
          <dt>Worries about</dt><dd>Meeting every spec, paperwork, delivery to a specific site, deadlines.</dd>
          <dt>What wins them</dt><dd>A complete, on-time response that answers every line of the request, with spec sheets.</dd>
          <dt>Watch out for</dt><dd>Required specs and certifications, delivery terms, deadlines. If a spec doesn't match what we have, say so in writing and offer an alternative. Bring large requests to your manager early.</dd></dl></div>
      </div>
      ${fact("orange", "Our showrooms span 10 states, from New York to California, so a contractor with jobs in several states can work with one supplier.")}

      <h2>First-contact questions</h2>
      <p>Whatever the channel, these questions get you to a correct quote fastest. Write the answers down.</p>
      <ol class="steps">
        <li><b>Who</b> is buying: homeowner, contractor, designer, dealer or business?</li>
        <li><b>What</b>: which rooms, how many doors, which opening types?</li>
        <li><b>Sizes</b>: measured openings and wall thickness, or do they need measurement?</li>
        <li><b>Style</b>: photos, models they liked, finish and hardware.</li>
        <li><b>Install</b>: our installers or their own? New construction or replacement?</li>
        <li><b>When</b>: the date they need it, and the delivery address or pick-up.</li>
        <li><b>Budget</b>: is there a range we should stay within?</li>
      </ol>

      <h2>How customers reach us</h2>
      <div class="tablewrap"><table><thead><tr><th>Channel</th><th>What to do</th></tr></thead><tbody>
        <tr><td>Showroom visit</td><td>Greet, ask the first-contact questions, show two or three options, let them try the hardware. Take their phone and email before they leave.</td></tr>
        <tr><td>Phone call</td><td>Answer with your name and United Porte. Ask the questions, then send a written quote by email the same day.</td></tr>
        <tr><td>Website chat</td><td>Reply quickly and briefly. Send product links. Move to a call or email when it gets detailed.</td></tr>
        <tr><td>Email and Request a Quote</td><td>Reply the same business day. Confirm sizes, swings and finishes in writing, and attach the quote.</td></tr>
        <tr><td>Video call</td><td>Walk them through the showroom or the door they're considering on camera. Follow up with a written quote.</td></tr>
        <tr><td>Referral</td><td>Ask who referred them and thank that person. Referred customers already trust us; make it easy.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Speed wins</strong><p>A customer who gets a clear quote the same day is far more likely to buy than one who waits a week. If you need time to check something, say when you'll get back to them, and do.</p></div>

      <h2>Trade accounts</h2>
      <p>Contractors, builders, designers and architects who buy for their work are <b>trade (B2B) accounts</b>. They expect trade pricing and come back job after job.</p>
      <ul class="plain">
        <li>Collect their company name, website and contact details, and mark them as a trade account.</li>
        <li>Offer the trade discount set by management. Ask ${who("approvals")} before quoting anything above it.</li>
        <li>Assign one manager, so they always deal with the same person.</li>
        <li>Tell them first about promotions and new products.</li>
      </ul>

      <h2>Leads and the CRM</h2>
      <p>Every customer contact lives in Bitrix: calls, emails, chats and website forms become <b>leads</b>, and a lead you are working on becomes a <b>deal</b>.</p>
      <div class="tablewrap"><table><thead><tr><th>Rule</th><th>Why</th></tr></thead><tbody>
        <tr><td>Act on every lead within 24 hours</td><td>A lead goes cold fast. Contact, qualify and turn it into a deal.</td></tr>
        <tr><td>Send customer email from Bitrix</td><td>The whole history stays with the customer, not in your inbox.</td></tr>
        <tr><td>Set a reminder for every next step</td><td>The deal comes back to the top when it's due.</td></tr>
        <tr><td>Put a value on each deal</td><td>Managers plan from it.</td></tr>
        <tr><td>Close deals when they're done</td><td>Mark them won once paid and delivered, or lost with a specific reason.</td></tr>
        <tr><td>Review deals older than 30 days</td><td>Call the customer, then move the deal forward or close it. Nothing should sit for 60 days.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>A customer-service call on the sales line</strong><p>Don't just transfer it. Take the order number, name, phone and the problem, tell the customer what happens next, and pass it to customer service in one complete message (Module 12). A good answer here often turns into the next sale.</p></div>

      <h2>Follow-up schedule</h2>
      <p>Most sales need more than one contact. Use this schedule for every open quote, and log each contact.</p>
      <div class="tablewrap"><table><thead><tr><th>When</th><th>What to send</th></tr></thead><tbody>
        <tr><td>Same day</td><td>The written quote, photos or links, and a summary of what was agreed.</td></tr>
        <tr><td>Day 2</td><td>A short check-in: "Any questions about the quote?" Offer measurement or samples.</td></tr>
        <tr><td>Day 5</td><td>Something useful: stock status in their size, a matching handle, or the AI preview.</td></tr>
        <tr><td>Day 10</td><td>A last friendly check-in. Ask if the project timing changed.</td></tr>
        <tr><td>After delivery</td><td>Check they inspected everything within 48 hours. Ask for a review or a referral when they're happy.</td></tr>
      </tbody></table></div>
      ${fact("blue", "Customers can save doors to a wishlist and compare models side by side on the website. Sending a shortlist with links is an easy Day 5 follow-up.")}

      ${fact("green", "Our fire-rated doors are a small, specialized line. They are outswing only, and adding the automatic bottom seal makes them very quiet too.")}

      <h2>What would you do?</h2>
      <p>Think of your answer first, then open each one.</p>
      <div class="cases">
        <details><summary>A contractor needs 30 interior doors for a job starting in 3 weeks.</summary><p>Ask for the door schedule (sizes, swings, wall thickness for every opening). Quote in-stock models first, since custom orders take 3 to 4 months. Offer assembled doors and our installation with the quantity discount. Remind them times are estimates and confirm the delivery address and any insurance paperwork for the building.</p></details>
        <details><summary>A homeowner in California wants doors delivered by Friday.</summary><p>Be honest: delivery to California takes about 15 to 21 business days, and longer in busy periods. Offer the fastest in-stock options, and check whether a showroom near them has what they need for pick-up. Never promise a date you can't keep.</p></details>
        <details><summary>A designer wants a hidden door painted to match the wall.</summary><p>Offer a primed hidden door, which must be painted after installation. Share the catalog, the sizes available and the finish samples. If the size is not standard, it may be a custom order: quote 3 to 4 months.</p></details>
        <details><summary>A homeowner says the door "has to be 36 inches" because the old one was.</summary><p>Ask them to measure the opening and the wall thickness, not the old door, or book the $75 measurement. Then use the rough opening for the door type they want.</p></details>
        <details><summary>A property manager asks for 12 fire-rated doors by the end of the month.</summary><p>Ask for the full specs and sizes, match each one, and note anything we cannot meet (for example, our fire-rated doors are outswing only). Bring it to your manager the same day so the quote goes out quickly.</p></details>
      </div>

<h2>Promotions through the year</h2>
      <div class="tablewrap"><table><thead><tr><th>When</th><th>What usually happens</th><th>What you do</th></tr></thead><tbody>
        <tr><td>Products of the week</td><td>A discount on selected products, changing weekly</td><td>Check the website every Monday</td></tr>
        <tr><td>Holiday weekends (Memorial Day, 4th of July, Veterans Day)</td><td>Website sales on selected doors and furniture</td><td>Message open deals, corporate accounts and dealers</td></tr>
        <tr><td>Black Friday to early December</td><td>The biggest promotion of the year</td><td>Contact every open deal; remind them of busy-season times</td></tr>
        <tr><td>Before a price increase</td><td>Advance notice from management</td><td>Tell open deals to buy before the new prices</td></tr>
        <tr><td>New collections</td><td>Launch, sometimes with early booking discounts</td><td>Learn them, update showroom labels, tell trade accounts</td></tr>
      </tbody></table></div>
      ${fact("green", "Greeting customers on holidays keeps you in touch. Short holiday messages with a reminder of current specials bring back old leads.")}
      <h2>Hands-on tasks</h2>
      ${tasks("m7", [
        "Sit in on calls with a homeowner and a contractor, and note the questions each one asks.",
        "Take one Request a Quote from the website and draft the reply with your trainer.",
        "Practice the seven first-contact questions in a role-play with your trainer.",
        "Set up the follow-up schedule for one of your open quotes.",
        "Review one past commercial quote with your manager and note how the specs were matched.",
        "Open your Bitrix deals and close or update every deal older than 30 days.",
        "Set up one trade account with the company details and the agreed discount.",
        "Check this week's products of the week on the website and send them to two open deals."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "What does a contractor usually care most about?", o: ["Finish samples", "Price per door, stock and delivery to the site", "The 360° tour", "Mirror options"], a: 1, why: "Contractors buy in volume and need predictable price, stock and delivery." },
        { q: "What should you ask a contractor for on a large job?", o: ["Their favorite color", "Their door schedule: every opening with size, swing and wall thickness", "A deposit before any questions", "Nothing"], a: 1, why: "The door schedule lets you quote every opening correctly and confirm swings in writing." },
        { q: "What do you send a designer after the first meeting?", o: ["An invoice", "Catalogs, finish samples and spec details", "A delivery date", "Nothing"], a: 1, why: "Designers choose on look and detail." },
        { q: "A homeowner measured their old door. What do you do?", o: ["Order that size", "Ask them to measure the opening and wall thickness, or book measurement", "Add 2 inches", "Order the next size up"], a: 1, why: "We need the opening and wall thickness, not the old door." },
        { q: "When should you reply to an email or Request a Quote?", o: ["The same business day", "Within a week", "Only if they call", "After the weekend"], a: 0, why: "Speed wins sales." },
        { q: "A commercial customer asks for a spec we cannot meet. What do you do?", o: ["Quote anyway", "Flag it in writing and offer an alternative", "Ignore the request", "Change the spec yourself"], a: 1, why: "Flag mismatches clearly and offer what we can supply." },
        { q: "What is the right follow-up two days after sending a quote?", o: ["Nothing; wait for them", "A short check-in asking if they have questions, with a measurement or samples offer", "A discount", "A new quote"], a: 1, why: "Day 2 is a short, helpful check-in." },
        { q: "A customer in California needs doors by Friday. What do you say?", o: ["No problem", "Delivery to California takes about 15 to 21 business days; let's find the fastest option", "Promise next week", "Ship it by air for free"], a: 1, why: "Be honest about the estimate and offer the best real option." },
        { q: "How soon must you act on a new lead?", o: ["Within 24 hours", "Within a week", "When you have time", "After the weekend"], a: 0, why: "No lead should sit idle for more than 24 hours." },
        { q: "A contractor buying for his clients asks about pricing. What is he?", o: ["A homeowner", "A trade (B2B) account", "A dealer", "A marketplace buyer"], a: 1, why: "Contractors, builders and designers are trade accounts with trade pricing." },
        { q: "A customer calls the sales line about a broken lock. What do you do?", o: ["Transfer and hang up", "Take the details, explain the next step and pass it on in one message", "Tell them to call back", "Ignore it"], a: 1, why: "Don't just transfer; do the right thing and pass on complete information." },
        { q: "A price increase is announced for next month. What do you do?", o: ["Nothing", "Tell your open deals so they can buy before it", "Raise your quotes today", "Hide it"], a: 1, why: "It helps customers save and closes deals." }
      ])}
      ${completeBox("m7")}${pager("m7")}`;
  };

  PAGES.m8 = function () {
    return `<p class="eyebrow">Part B · Module 8</p><h1>Selling skills</h1>
      <div class="meta"><span><b>Time</b> about 70 min</span><span><b>Ends with</b> 12-question quiz</span></div>
      <p class="lead">How to run a showroom visit, the questions that uncover what the customer needs, the tools that help them decide, what to suggest for each room, handling objections, closing the sale and following up.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Run a showroom visit from greeting to quote.</li>
        <li>Use our website tools to help a customer decide.</li>
        <li>Suggest the right options for each room.</li>
        <li>Answer the most common objections.</li>
        <li>Close the sale with every detail confirmed.</li>
        <li>Follow up in writing and confirm every detail.</li></ul></div>

      <h2>The showroom visit</h2>
      <ol class="steps">
        <li><b>Greet</b> and ask what brings them in.</li>
        <li><b>Discover</b> the rooms, sizes, style and timeline.</li>
        <li><b>Show</b> two or three options that fit, not twenty.</li>
        <li><b>Demonstrate</b> hardware: let them open a Europe magnetic lock and a soft-close slider.</li>
        <li><b>Quote</b> with services and delivery, and offer measurement.</li>
        <li><b>Follow up</b> within 24 hours.</li>
      </ol>

      <h2>Discovery questions</h2>
      <div class="tablewrap"><table><thead><tr><th>Ask</th><th>Why</th></tr></thead><tbody>
        <tr><td>Which rooms, and how many doors?</td><td>Sets quantity and the right widths.</td></tr>
        <tr><td>How do the doors need to open?</td><td>Swing, pocket, barn, bypass or hidden.</td></tr>
        <tr><td>What style do you like? Do you have photos?</td><td>Narrows the choice fast.</td></tr>
        <tr><td>Do you have measurements? How thick are the walls?</td><td>Rough opening and extensions.</td></tr>
        <tr><td>Who is installing?</td><td>Opens the installation sale.</td></tr>
        <tr><td>When do you need them?</td><td>Stock or custom order.</td></tr>
        <tr><td>Is there a budget we should stay within?</td><td>Avoids showing the wrong range.</td></tr>
      </tbody></table></div>

      <h2>Tools that help customers decide</h2>
      <div class="tablewrap"><table><thead><tr><th>Tool</th><th>Use it when</th></tr></thead><tbody>
        <tr><td>AI room preview</td><td>The customer can't picture the door in their home. They upload a room photo and see it.</td></tr>
        <tr><td>Free finish samples</td><td>They are choosing between colors. Samples are free; delivery is $10.</td></tr>
        <tr><td>Video call</td><td>The customer can't come to a showroom.</td></tr>
        <tr><td>360° showroom tour</td><td>They want to browse before visiting.</td></tr>
        <tr><td>Compare and wishlist</td><td>They are deciding between a few models.</td></tr>
        <tr><td>PDF catalogs</td><td>Designers and contractors want specs to keep.</td></tr>
      </tbody></table></div>
      ${fact("green", "Europe handles use a magnetic lock instead of a spring latch, so the door closes quietly. Let customers try one in the showroom.")}

      <h2>Common objections</h2>
      <div class="tablewrap"><table><thead><tr><th>They say</th><th>You can say</th></tr></thead><tbody>
        <tr><td>"It's expensive."</td><td>An interior swing door set includes the frame, trims, hinges and handle, not just a slab. Our doors are European-made and 1 9/16 in. thick. Affirm financing is available on the website.</td></tr>
        <tr><td>"It takes too long."</td><td>In-stock doors arrive in about 2 to 7 business days in NJ, NY and CT; it depends on your state. Let me check the time for your address and show you what is in stock in your size.</td></tr>
        <tr><td>"I'm worried it won't fit."</td><td>Our in-home measurement is $75, and it means the order is right the first time.</td></tr>
        <tr><td>"My contractor will install it."</td><td>That's fine. Our installers know these doors, and improper installation can void the warranty. Here is our price if you'd like the option.</td></tr>
        <tr><td>"I need to think about it."</td><td>Of course. I'll send the quote and photos today so you have everything in one place.</td></tr>
        <tr><td>"I saw something cheaper online."</td><td>Compare what's included: our interior swing door set comes with the frame, trims, hinges and handle, and we offer measurement, installation and a 2-year warranty on doors.</td></tr>
        <tr><td>"Can you give me a discount?"</td><td>If there's a promo, it applies to the door. Anything above the standard discount needs approval, so don't promise it yourself; ask ${who("approvals")}.</td></tr>
        <tr><td>"Can you guarantee the date?"</td><td>Lead and delivery times are estimates, and busy periods can add a week or two. I'll give you a realistic range and keep you updated.</td></tr>
      </tbody></table></div>

      <h2>What to suggest, room by room</h2>
      <p>Suggest options that solve a real need in that room. One good suggestion beats a long list.</p>
      <div class="tablewrap"><table><thead><tr><th>Room</th><th>Door ideas</th><th>Options to offer</th></tr></thead><tbody>
        <tr><td>Bathroom</td><td>Swing or pocket door; frosted glass if they want light</td><td>Privacy lock (WC turnknob), automatic bottom seal</td></tr>
        <tr><td>Bedroom</td><td>Swing door; solid core for quiet</td><td>Privacy lock, automatic bottom seal, concealed hinges</td></tr>
        <tr><td>Closet</td><td>Bypass, bi-fold or barn bypass; mirror doors make a room look bigger</td><td>Soft close on sliding doors</td></tr>
        <tr><td>Laundry</td><td>Swing, pocket or barn door</td><td>Ventilation slots</td></tr>
        <tr><td>Pantry or kitchen</td><td>Barn or pocket door to save space; glass to show the room</td><td>Soft close, floor guide</td></tr>
        <tr><td>Home office</td><td>Solid core swing door, or French doors with glass</td><td>Automatic bottom seal, entry lock with key</td></tr>
        <tr><td>Living areas</td><td>Hidden door for a clean wall, French or double doors for wide openings</td><td>Concealed hinges, matching baseboards</td></tr>
        <tr><td>Front entry</td><td>Exterior door, sidelites, transom for tall openings</td><td>Smart or fingerprint lock; remind them about the canopy; the climatic drop seal is free</td></tr>
      </tbody></table></div>
      <p>For every job, also offer measurement and installation.</p>

      <h2>Sliding doors: the extras customers forget</h2>
      <p>Barn, pocket and closet doors need more than the slab and rail. Go through this list on every sliding door, so the installer doesn't arrive to find something missing.</p>
      <div class="tablewrap"><table><thead><tr><th>Item</th><th>Why</th></tr></thead><tbody>
        <tr><td>Soft close</td><td>One per side of each door that should close softly. A double bypass needs 2.</td></tr>
        <tr><td>Floor guide groove cut</td><td>Keeps the door from swinging out at the bottom.</td></tr>
        <tr><td>Handles or pulls, and their cuts</td><td>Pulls are cut through the door, so each door needs one on each face.</td></tr>
        <tr><td>Rail length</td><td>Long enough for the door to open fully. Check the clear wall beside the opening.</td></tr>
        <tr><td>Trims and extensions</td><td>Pocket doors still need trims, and extensions on thick walls.</td></tr>
        <tr><td>Lock or privacy pull</td><td>A pocket door with a lock pull needs a striker, cut on the right leaf.</td></tr>
      </tbody></table></div>

      <h2>Say it better</h2>
      <div class="tablewrap"><table><thead><tr><th>Instead of</th><th>Try</th></tr></thead><tbody>
        <tr><td>"We only have one in stock. The others come December 9. Does that work?"</td><td>"We have one in stock now; it's a popular model. I can show you two very similar options available today, or we can wait for the next shipment. Which do you prefer?"</td></tr>
        <tr><td>"That's not possible."</td><td>"We can't make that exact size, but here's what we can do."</td></tr>
        <tr><td>"Customer service will call you."</td><td>"I've passed your details on, and you'll hear back today. Here's my number if you don't."</td></tr>
        <tr><td>"Here's the invoice, please pay."</td><td>"Here's your invoice. Please check the sizes, swings and finishes and sign it, then I'll reserve your doors."</td></tr>
      </tbody></table></div>

      <h2>Reviews and referrals</h2>
      <ul class="plain">
        <li>Ask for a review when the customer is happiest: after a smooth delivery or a finished installation, or when they thank you.</li>
        <li>Aim for at least 3 reviews every month.</li>
        <li>Make it easy: send the review link in a short message.</li>
        <li>Happy contractors and designers are also asked for a referral.</li>
      </ul>

      <h2>Closing the sale</h2>
      <ol class="steps">
        <li><b>Summarize</b> what they're buying, door by door.</li>
        <li><b>Confirm in writing</b> every detail listed below.</li>
        <li><b>Explain payment.</b> Payment is due when the order is placed; Affirm financing is available on the website.</li>
        <li><b>Set expectations.</b> Times are estimates, and they must inspect the delivery within 48 hours.</li>
        <li><b>Agree next steps:</b> measurement visit, delivery or pick-up, installation date.</li>
      </ol>

      <h2>Follow-up and confirmation</h2>
      <p>Before the customer pays, confirm in writing: <b>model, finish, size, opening type, swing (and active leaf), hardware, services, delivery or pick-up, and lead time.</b> Most problems after the sale start with a detail that was only agreed out loud.</p>
      <div class="code"><strong>Sample follow-up</strong><p>Hi [Name], thank you for visiting United Porte today. As promised, here is your quote for [doors] with [services]. Delivery is [lead time]. Please check the sizes, swing directions and finishes listed, and let me know if anything should change. I'm happy to set up a measurement visit if you'd like. [Your name], United Porte</p></div>
      ${fact("orange", "Customers can save doors to a wishlist and compare models side by side on the website. It is a handy way to send them a shortlist after a visit.")}

      <h2>What would you do?</h2>
      <p>Think of your answer first, then open each one.</p>
      <div class="cases">
        <details><summary>A couple disagrees between two door styles.</summary><p>Narrow to the two options, then use the AI room preview with a photo of their room, or send free finish samples. Seeing it in their own space usually settles it.</p></details>
        <details><summary>A customer wants the quietest possible bedroom door.</summary><p>Suggest a solid-core door with the automatic bottom seal and a privacy lock. Let them try a Europe handle with the quiet magnetic lock in the showroom.</p></details>
        <details><summary>The customer says another store quoted less for "the same door".</summary><p>Ask what the other quote includes. For an interior swing door, ours includes the frame, trims, hinges and handle; theirs may be a slab only. Point out measurement, installation and the 2-year warranty.</p></details>
        <details><summary>A customer is ready to buy but hasn't measured.</summary><p>Offer the $75 in-home measurement before you place the order, or check their measurements against the rough opening formula for that door type.</p></details>
        <details><summary>A customer buying a front door asks what else they need.</summary><p>Ask about sidelites or a transom, suggest a smart or fingerprint lock, remind them a canopy keeps the warranty, and offer the free climatic drop seal and installation.</p></details>
      </div>

<h2>Handling difficult situations</h2>
      <div class="tablewrap"><table><thead><tr><th>Situation</th><th>What to do</th></tr></thead><tbody>
        <tr><td>An angry customer</td><td>Let them finish. Apologize for the trouble, repeat the problem back, and say exactly what you'll do and when. Then do it.</td></tr>
        <tr><td>An undecided or confused customer</td><td>Go back to their needs. Narrow to two options, show both side by side, offer samples or the AI preview.</td></tr>
        <tr><td>Trouble placing an online order</td><td>Stay on the line, check for a billing address mismatch, or create an invoice and send a payment link.</td></tr>
        <tr><td>The customer wants to visit a showroom</td><td>Find the nearest showroom, give hours and address, and offer to book a time.</td></tr>
        <tr><td>We don't have what they want</td><td>Say what we can do: a similar model, a cut stock door, or the date of the next shipment.</td></tr>
        <tr><td>A corporate or trade customer</td><td>Collect company details, offer trade pricing, assign one manager, and answer fast.</td></tr>
        <tr><td>The customer is ready to buy more</td><td>Add value: matching handles, soft close, bottom seals, installation.</td></tr>
      </tbody></table></div>

      <h2>Adding value, not just items</h2>
      <ul class="plain">
        <li>Suggest what makes the doors work better: soft close, privacy locks where needed, bottom seals for quiet rooms.</li>
        <li>Offer measurement when sizes are uncertain, and installation on every order.</li>
        <li>For entry doors: smart lock, canopy reminder, drop seal.</li>
        <li>Make the order complete, so the installer has everything on the day.</li>
      </ul>
      <h2>Hands-on tasks</h2>
      ${tasks("m8", [
        "Run a full mock showroom visit with your trainer playing the customer.",
        "Use the AI room preview on the website with a photo of a room.",
        "Answer three objections out loud in your own words.",
        "Write and send a practice follow-up email to your trainer.",
        "Pick three rooms and suggest a door and two options for each, using the room table.",
        "Role-play closing a sale with your trainer, using the five closing steps.",
        "Quote a double barn door and check it against the sliding-door extras list.",
        "Send a review request to one happy customer.",
        "Role-play an angry customer call with your trainer using the steps above."
      ])}

      <h2>Quiz</h2>
      ${quiz([
        { q: "How many options should you show a customer at first?", o: ["As many as possible", "Two or three that fit", "Only one", "None until they ask"], a: 1, why: "Too many choices slow the decision." },
        { q: "The customer can't picture the door in their home. Which tool helps?", o: ["The delivery table", "The AI room preview", "The warranty page", "1C"], a: 1, why: "They upload a room photo and see the door in it." },
        { q: "The customer says it's expensive. A good first answer?", o: ["Offer a 30% discount", "Explain what the set includes and mention financing", "Agree and move on", "Show cheaper competitors"], a: 1, why: "Show the value, then mention Affirm." },
        { q: "When should you follow up after a visit?", o: ["Within 24 hours", "After a month", "Only if they call", "Never"], a: 0, why: "Follow up within 24 hours." },
        { q: "What must be confirmed in writing before payment?", o: ["Only the price", "Model, finish, size, opening type, swing, hardware, services, delivery and lead time", "Only the delivery date", "Nothing"], a: 1, why: "Most problems start with a detail agreed only out loud." },
        { q: "The customer's contractor will install. What do you say?", o: ["Then we can't sell to you", "Fine; our installers know these doors and improper installation can void the warranty", "Nothing", "Insist on our installer"], a: 1, why: "Respect their choice, and offer our installation as an option." },
        { q: "What should you suggest for a laundry room door?", o: ["Mirror glass", "Ventilation slots", "A fingerprint lock", "Sidelites"], a: 1, why: "Ventilation slots help air move in a laundry room." },
        { q: "A customer asks you for a bigger discount. What do you do?", o: ["Give it", "Don't promise it; anything above standard needs approval", "Say no to everything", "Add it to the promo"], a: 1, why: "Discounts above standard need approval from " + whoText("approvals") + "." },
        { q: "What must you tell every customer when closing the sale?", o: ["Nothing", "Times are estimates, and they must inspect the delivery within 48 hours", "Delivery is guaranteed", "Returns are free"], a: 1, why: "Setting expectations prevents most complaints later." },
        { q: "A customer orders a barn door. Which extra is easy to forget?", o: ["Window film", "The floor guide groove cut", "A deadbolt", "A peephole"], a: 1, why: "Sliding doors need soft close, floor guide, pulls and their cuts." },
        { q: "When is the best time to ask for a review?", o: ["Before they pay", "After a smooth delivery or installation", "During a complaint", "Never"], a: 1, why: "Ask when the customer is happiest." },
        { q: "A customer is angry about a late delivery. First step?", o: ["Argue", "Let them finish, apologize, and say what you'll do and when", "Transfer the call", "Offer a refund"], a: 1, why: "Listening first calms the call; then commit to a clear next step." }
      ])}
      ${completeBox("m8")}${pager("m8")}`;
  };

