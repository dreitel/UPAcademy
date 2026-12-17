  PAGES.m1 = function () {
    return '<p class="eyebrow">Part A · Module 1</p><h1>Company and team</h1>' +
      '<div class="meta"><span><b>Time</b> about 45 min</span><span><b>Ends with</b> 9-question quiz</span></div>' +
      '<p class="lead">Who we are, what we sell, the services we offer, where we operate, who our customers are, and who to ask when you are stuck.</p>' +
      '<div class="goals"><h3>By the end you can</h3><ul>' +
      "<li>Explain what United Porte sells in two sentences.</li>" +
      "<li>Name our brands and what each one makes.</li><li>Quote our standard services and know who arranges each installation.</li>" +
      "<li>Point a customer to their nearest showroom.</li>" +
      "<li>Recognize our customer types and what each one usually needs.</li>" +
      "<li>Route a question to the right person on the first try.</li></ul></div>" +

      "<h2>Who we are</h2>" +
      "<p>United Porte was founded in 2007 in New York and sells European doors in the US. Our products are made by partner factories in Europe and shipped to our warehouse in Bayonne, New Jersey, which is also our headquarters. From there they go to 18 showrooms in 10 states and to customers across the country.</p>" +
      "<p>Our customers are homeowners, builders, contractors, architects and designers, dealers who resell our doors, and commercial buyers.</p>" +
      '<div class="contact">' +
      '<div><span>Main line</span><b>+1 (332) 322-2808</b><button class="copy" data-copy="+1 (332) 322-2808">Copy</button></div>' +
      '<div><span>Sales email</span><b>sales@unitedporte.us</b><button class="copy" data-copy="sales@unitedporte.us">Copy</button></div>' +
      '<div><span>HQ and warehouse</span><b>8 New Hook Rd, Bayonne, NJ 07002</b></div></div>' +

      fact("orange", "Our doors are built by partner factories in Ukraine, Poland and Spain, then shipped across the ocean to Bayonne.") +
      "<h2>What we sell</h2>" +
      "<p>Customers and the website use brand names, so learn which brand makes which line. The last column is the first thing customers usually ask about.</p>" +
      '<div class="tablewrap"><table><thead><tr><th>Product line</th><th>Brand</th><th>Know this first</th></tr></thead><tbody>' +
      "<tr><td>Interior doors: swing, pocket, barn, bypass, bi-fold, hidden and frameless</td><td>Sartodoors</td><td>A standard single swing set includes the slab, jamb, trims, hinges and a passage handle.</td></tr>" +
      "<tr><td>Exterior and entry doors, patio doors, sidelites and transoms</td><td>VDOM</td><td>The door needs a canopy or overhang above it to keep the warranty.</td></tr>" +
      "<tr><td>Door hardware: handles, locks, hinges, smart locks</td><td>Tupai, DND</td><td>USA handles use a standard latch; Europe handles use a magnetic lock.</td></tr>" +
      "<tr><td>Windows</td><td>Armalux, VDOM</td><td>Made to order: 12 to 16 weeks.</td></tr>" +
      "<tr><td>Kitchen cabinets and full kitchen sets</td><td>Wallkitchens</td><td>Cabinets ship flat-packed and are assembled on site.</td></tr>" +
      "<tr><td>Bathroom vanities, mirrors and storage</td><td>Bath Oasis</td><td>The faucet is included in the set at no extra cost.</td></tr>" +
      "<tr><td>Baseboards and decorative wall panels</td><td>Armalux, Sartodoors</td><td>Baseboards come in packs of eight 8 ft pieces.</td></tr>" +
      "</tbody></table></div>" +

      fact("blue", "Our hidden doors can be made up to 108 inches tall. That is 9 feet of door that sits flush with the wall.") +
      "<h2>Services we offer</h2>" +
      "<p>Offer these with every sale. Prices are the website prices; confirm on the product page before you quote. <b>Installation prices are base prices</b> and can change with each job. Service times are estimates and can run a week or two longer in busy periods.</p>" +
      '<div class="tablewrap"><table><thead><tr><th>Service</th><th>Price</th><th>What it covers</th></tr></thead><tbody>' +
      '<tr><td>Design consultation</td><td class="num">Free</td><td>Help choosing models, finishes and hardware.</td></tr>' +
      '<tr><td>In-home measurement</td><td class="num">$75</td><td>A professional measures every opening before the order is placed.</td></tr>' +
      '<tr><td>Custom size</td><td class="num">$75 / $150</td><td>A stock door cut to size: $75 standard, $150 hidden doors. Ready in about 1 to 5 business days.</td></tr>' +
      '<tr><td>Door assembly</td><td class="num">$99</td><td>The door is attached to its frame before delivery, so installation is faster.</td></tr>' +
      '<tr><td>Door installation</td><td class="num">from $320</td><td>Base price: interior swing door from $320; hidden $350; pocket $400. Exterior priced by job. The final price depends on the job.</td></tr>' +
      '<tr><td>Window installation</td><td class="num">from $400</td><td>Base price per window. The final price depends on the job.</td></tr>' +
      '<tr><td>Vanity and kitchen installation</td><td class="num">By quote</td><td>Done by a separate installer. Contact ' + who("bath") + ' (head of Bath Oasis) to arrange it.</td></tr>' +
      "</tbody></table></div>" +
      '<div class="rule"><strong>Rule</strong><p>We install doors, windows, vanities and kitchen cabinets. Doors and windows go through our door installers; vanities and kitchens go to a different installer, arranged through ' + who("bath") + ' (head of Bath Oasis).</p></div>' +

      
      fact("green", "Customers can upload a photo of their room, and the website's AI preview shows the door they picked installed in it.") +
      "<h2>Where we operate</h2>" +
      "<h3>Warehouses</h3>" +
      "<p>You will see these names in 1C and in warehouse chats.</p>" +
      '<div class="tablewrap"><table><thead><tr><th>Name in 1C</th><th>Location</th><th>Note</th></tr></thead><tbody>' +
      "<tr><td><code>HOOK</code></td><td>Bayonne, NJ · 8 New Hook Rd</td><td>Main warehouse and HQ</td></tr>" +
      "<tr><td><code>Hook 51</code></td><td>Bayonne, NJ</td><td>Newer warehouse next to Hook</td></tr>" +
      "<tr><td><code>MAIN</code></td><td>Staten Island, NY</td><td>Second East Coast stock location</td></tr>" +
      "<tr><td>California</td><td>West Coast warehouse</td><td>Serves CA and AZ orders</td></tr><tr><td>Albuquerque</td><td>Albuquerque, NM showroom</td><td>Transfer point for western deliveries</td></tr>" +
      "</tbody></table></div>" +
      "<h3>Showrooms</h3>" +
      "<p>We have 18 showrooms open now, with one more opening soon. Pick-ups are by appointment.</p>" +
      "<p>Showrooms marked <em class=\"dl\">Dealer</em> are run by dealers, not by the corporate office. Module 14 explains how we work with them.</p>" +
      '<div class="rooms"><div><h3>East</h3><ul>' +
      "<li><span>Bayonne, NJ</span><span>8 New Hook Rd</span></li>" +
      "<li><span>Brooklyn, NY</span><span>2747 Coney Island Ave</span></li>" +
      "<li><span>Staten Island, NY</span><span>3000 Richmond Terrace</span></li>" +
      "<li><span>Farmingdale, NY</span><span>1290 Broadhollow Rd</span></li>" +
      "<li><span>Port Jervis, NY <em class=\"dl\">Dealer</em></span><span>84 Front St</span></li>" +
      "<li><span>Huntingdon Valley, PA <em class=\"dl\">Dealer</em></span><span>609 County Line Rd</span></li>" +
      "<li><span>North Miami Beach, FL <em class=\"dl\">Dealer</em></span><span>16779 N Miami Ave</span></li>" +
      "<li><span>Fort Lauderdale, FL <em class=\"dl\">Dealer</em></span><span>917-A NE 62nd Ct</span></li>" +
      "<li><span>Fort Myers, FL <em class=\"dl\">Dealer</em></span><span>19451 S Tamiami Trail</span></li>" +
      "<li><span>Brooklyn, NY (Industry City)</span><span>Opening soon</span></li>" +
      '</ul></div><div><h3>Central</h3><ul>' +
      "<li><span>Richmond, TX (Houston)</span><span>6355 S Peek Rd, Unit 600</span></li>" +
      "<li><span>Carpentersville, IL (Chicago) <em class=\"dl\">Dealer</em></span><span>2154 Randall Rd</span></li>" +
      "<li><span>River Grove, IL <em class=\"dl\">Dealer</em></span><span>2801 N Thatcher Ave</span></li>" +
      '</ul></div><div><h3>West</h3><ul>' +
      "<li><span>Albuquerque, NM <em class=\"dl\">Dealer</em></span><span>3540 Pan American Fwy NE, Ste C</span></li>" +
      "<li><span>Scottsdale, AZ <em class=\"dl\">Dealer</em></span><span>15475 N Greenway Hayden Loop, Ste B5</span></li>" +
      "<li><span>Sandy, UT <em class=\"dl\">Dealer</em></span><span>834 E 9400 S, #65</span></li>" +
      "<li><span>San Jose, CA</span><span>1724 Junction Ave, Ste D</span></li>" +
      "<li><span>San Bruno, CA</span><span>1230 El Camino Real, Ste K</span></li>" +
      "<li><span>Santa Fe Springs, CA</span><span>12631 Allard St</span></li>" +
      '</ul></div></div>' +
'<p style="margin-top:14px">Showroom emails follow the pattern <code>location@unitedporte.us</code>, for example <code>statenisland@unitedporte.us</code>.</p>' +

      fact("dark", "Our aluminium entry doors have an 18 mm thermal break in the frame, which stops cold from passing straight through the metal.") +
      "<h2>Who our customers are</h2>" +
      "<p>Most people who walk in or call fit one of these types. Spotting the type early tells you what to ask and what to offer.</p>" +
      '<div class="tablewrap"><table><thead><tr><th>Customer</th><th>What they usually need</th><th>What to offer</th></tr></thead><tbody>' +
      "<tr><td>Homeowner</td><td>A few doors for a remodel; help choosing a style; worried about fit and installation.</td><td>Free design consultation, $75 in-home measurement, installation, free finish samples.</td></tr>" +
      "<tr><td>Contractor or builder</td><td>Many doors at once, fast stock, delivery to the job site, clear specs.</td><td>In-stock models, assembled doors ($99) to save install time, installation quantity discounts from 10 doors.</td></tr>" +
      "<tr><td>Designer or architect</td><td>A specific look: hidden doors, custom finishes, matching hardware.</td><td>Samples, catalogs, hidden and frameless doors, the 3 to 4 month custom order timeline up front.</td></tr>" +
      "<tr><td>Dealer</td><td>Resells our doors from their own store.</td><td>Dealer pricing from the office, never from the website. Covered in Module 14.</td></tr>" +
      "<tr><td>Commercial buyer</td><td>Spec sheets, fire-rated doors, large quantities.</td><td>Spec sheets and catalogs; bring large requests to your manager early.</td></tr>" +
      "</tbody></table></div>" +
      "<h3>Ways a customer can reach us</h3>" +
      '<ul class="plain"><li>Visit a showroom, or take the 360° showroom tour online.</li><li>Call the main line or a showroom, or email sales@unitedporte.us.</li><li>Use the chat, video call or Request a Quote buttons on the website.</li><li>Order online, with Affirm financing available at checkout.</li></ul>' +

      "<h2>Who to ask what</h2>" +
      "<p>Asking the right person first saves a day. Put every request in writing, and put order details in the 1C comment too.</p>" +
      contactsTable() +

      "<h2>The tools we work in</h2>" +
      '<div class="tablewrap"><table><thead><tr><th>Tool</th><th>What it\'s for</th></tr></thead><tbody>' +
      "<tr><td>1C</td><td>Invoices, stock, reserves, returns, payments. The record of every order (Module 9).</td></tr>" +
      "<tr><td>Bitrix (CRM)</td><td>Leads, deals, follow-up tasks, customer email and the team messenger. Every customer contact is logged here (Module 7).</td></tr>" +
      "<tr><td>TeamUp calendar</td><td>Installation and measurement appointments.</td></tr>" +
      "<tr><td>Telegram</td><td>Quick questions to the people in the contact list above.</td></tr>" +
      "</tbody></table></div>" +
      '<div class="rule"><strong>Look and sound professional</strong><p>Our brand guidelines ask three things of every salesperson: look professional, talk professional, and finish the whole service professionally, from the first call to the follow-up after installation.</p></div>' +

      "<h2>How an order moves through the company</h2>\n      <ol class=\"steps\">\n        <li><b>Lead.</b> A call, chat, email, website form or showroom visit becomes a lead in Bitrix.</li>\n        <li><b>Quote.</b> You ask the first-contact questions and send a written quote the same day.</li>\n        <li><b>Invoice.</b> The order is entered in 1C; the customer checks and signs it.</li>\n        <li><b>Payment.</b> Payment is taken and matched to the invoice number.</li>\n        <li><b>Reserve or production.</b> Stock is reserved; cuts and precuts go to production.</li>\n        <li><b>Warehouse.</b> The order is picked and packed, and the warehouse accepts it (green check).</li>\n        <li><b>Delivery or pick-up.</b> Our trucks, a freight partner, a parcel service, or a showroom pick-up.</li>\n        <li><b>Installation.</b> If ordered, booked in the TeamUp calendar.</li>\n        <li><b>Follow-up.</b> Check the 48-hour inspection, ask for a review, close the deal in Bitrix.</li>\n      </ol>\n      <h2>Words you'll hear every day</h2>\n      <div class=\"tablewrap\"><table><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody>\n        <tr><td>Set</td><td>A door sold with its frame, trims, hinges and hardware</td></tr>\n        <tr><td>Slab</td><td>The door leaf alone</td></tr>\n        <tr><td>Hook, Main, H51</td><td>Our warehouses: Hook (Bayonne), Main (Staten Island), Hook 51 (next to Hook)</td></tr>\n        <tr><td>Transit warehouse</td><td>A showroom's warehouse in 1C, used for customer pick-ups there</td></tr>\n        <tr><td>Works</td><td>Cuts and precuts done on a door before it ships</td></tr>\n        <tr><td>Precut</td><td>Holes and grooves cut for hinges, locks, handles or pulls</td></tr>\n        <tr><td>Schema</td><td>The 1C setting that combines warehouse and delivery method</td></tr>\n        <tr><td>Realization</td><td>The 1C sale document that marks goods as shipped or handed over</td></tr>\n        <tr><td>Lead and deal</td><td>A new enquiry in Bitrix, and an enquiry you are actively working</td></tr>\n        <tr><td>COI</td><td>Certificate of Insurance, required by some buildings before delivery</td></tr>\n        <tr><td>CM</td><td>Short for customer in team chats</td></tr>\n        <tr><td>Dealer</td><td>A business that resells our products and is not owned by the company</td></tr>\n      </tbody></table></div>" +
      "<h2>Hands-on tasks</h2>" +
      tasks("m1", [
        "Shadow a showroom salesperson for at least one full customer visit.",
        "Walk the Bayonne warehouse with a team member and find the <code>HOOK</code> and <code>Hook 51</code> areas.",
        "Save the main line, sales email and your showroom's email in your phone.",
        "Open unitedporte.us and find one interior door, one exterior door and one handle.",
        "Introduce yourself in the sales and ops chats.",
        "Follow one order through every step, from lead to follow-up, and note who handled each step.",
        "Learn the word list on this page and explain five of the words to your trainer."
      ]) +

      "<h2>Quiz</h2><p>Pick an answer to see why it is right or wrong.</p>" +
      quiz([
        { q: "Which brand makes our interior doors?", o: ["VDOM", "Sartodoors", "Bath Oasis", "Armalux"], a: 1, why: "Sartodoors is the interior door brand. VDOM is exterior doors and some windows." },
        { q: "A customer wants the vanity they bought installed. What do you do?", o: ["Tell them we do not install vanities", "Book it as a door installation", "Contact " + whoText("bath") + " (head of Bath Oasis) to arrange the installer", "Ask the warehouse"], a: 2, why: "We do install vanities and kitchen cabinets, but through a separate installer arranged by " + whoText("bath") + ", head of Bath Oasis." },
        { q: "A homeowner is not sure about their door sizes. What do you offer?", o: ["Guess from photos", "Professional in-home measurement for $75", "Order the standard 36 in. door", "Tell them to come back later"], a: 1, why: "In-home measurement is $75 and prevents the most expensive mistake: the wrong size." },
        { q: "What comes with a standard interior single swing door set?", o: ["Only the slab", "Slab, jamb, trims, hinges and a passage handle", "Slab and handle", "Slab and installation"], a: 1, why: "A standard single swing set includes the slab, jamb, trims, hinges and a passage handle. Other configurations have their own sets." },
        { q: "A dealer wants a discount above their standard level. Who approves it?", o: ["You", whoText("approvals"), "The warehouse", "The installer"], a: 1, why: "Discounts above standard and restocking waivers need approval from " + whoText("approvals") + "." },
        { q: "Where is every customer contact logged?", o: ["In your personal email", "In Bitrix, our CRM", "On paper", "Nowhere"], a: 1, why: "Leads, deals and customer email all live in Bitrix." },
        { q: "Where are installation and measurement appointments booked?", o: ["1C", "The TeamUp calendar", "Telegram", "The website"], a: 1, why: "Appointments go in TeamUp with the customer details and notes." },
        { q: "What is a slab?", o: ["A complete door set", "The door leaf alone", "A box of trims", "A frame"], a: 1, why: "A slab is the door leaf; a set adds the frame, trims, hinges and hardware." },
        { q: "Which warehouse is Main?", o: ["Bayonne", "Staten Island", "California", "Hook 51"], a: 1, why: "Hook is Bayonne; Main is Staten Island." }
      ]) +
      completeBox("m1") + pager("m1");
  };

  function plan(side, dir) {
    var L = side === "L", hx = L ? 40 : 120, fx = L ? 120 : 40, lx = L ? 118 : 42, s;
    if (dir === "in") {
      s = '<line class="leaf" x1="' + hx + '" y1="95" x2="' + hx + '" y2="15"/>' +
          '<path class="arc" d="M' + fx + ' 95 A80 80 0 0 ' + (L ? 0 : 1) + ' ' + hx + ' 15"/>';
    } else {
      s = '<line class="leaf" x1="' + hx + '" y1="105" x2="' + hx + '" y2="185"/>' +
          '<path class="arc" d="M' + fx + ' 105 A80 80 0 0 ' + (L ? 1 : 0) + ' ' + hx + ' 185"/>';
    }
    return '<svg viewBox="0 0 160 200" role="img" aria-label="' + (L ? "Left " : "Right ") + dir + 'swing, top view">' +
      '<text class="side" x="' + lx + '" y="22">INSIDE</text><text class="side" x="' + lx + '" y="192">OUTSIDE</text>' +
      '<rect class="wall" x="4" y="95" width="36" height="10"/><rect class="wall" x="120" y="95" width="36" height="10"/>' +
      s + '<circle class="pin" cx="' + hx + '" cy="100" r="4.5"/></svg>';
  }

  PAGES.m2 = function () {
    return `<p class="eyebrow">Part A · Module 2</p><h1>Door basics and terminology</h1>
      <div class="meta"><span><b>Time</b> about 50 min</span><span><b>Ends with</b> 11-question quiz</span></div>
      <p class="lead">The words you will hear every day: the parts of a door, how doors open, which way they swing, how sizes work, and the hardware names.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Point to the slab, jamb, casing, hinges and striker on any door.</li>
        <li>Name every opening type we sell and where each one is used.</li>
        <li>Describe a door's swing the way United Porte writes it.</li>
        <li>Work out the rough opening for any door from its size.</li>
        <li>Pick the right handle function: passage, privacy, entry or smart.</li></ul></div>

      <h2>The parts of a door</h2>
      <p>A door is more than the slab. When a customer says "the door", ask which part they mean.</p>
      <figure class="figure">
        <svg class="anat" viewBox="0 0 520 340" role="img" aria-label="Front view of an interior door with its parts labeled">
          <line class="floor" x1="20" y1="316" x2="500" y2="316"/>
          <rect class="casing" x="110" y="26" width="200" height="290"/>
          <rect class="jamb" x="126" y="42" width="168" height="274"/>
          <rect class="slab" x="132" y="48" width="156" height="268"/>
          <rect class="hw" x="129" y="70" width="7" height="24" rx="1.5"/>
          <rect class="hw" x="129" y="250" width="7" height="24" rx="1.5"/>
          <rect class="hw" x="288" y="180" width="6" height="16" rx="1"/>
          <line class="lever" x1="268" y1="188" x2="242" y2="188"/>
          <circle class="hw" cx="268" cy="188" r="8"/>
          <g class="lead">
            <line x1="344" y1="46" x2="306" y2="46"/><circle cx="306" cy="46" r="2.5"/>
            <line x1="344" y1="112" x2="291" y2="112"/><circle cx="291" cy="112" r="2.5"/>
            <line x1="344" y1="150" x2="274" y2="182"/><circle cx="274" cy="182" r="2.5"/>
            <line x1="344" y1="210" x2="295" y2="190"/><circle cx="295" cy="190" r="2.5"/>
            <line x1="344" y1="270" x2="230" y2="270"/><circle cx="230" cy="270" r="2.5"/>
            <line x1="84" y1="160" x2="130" y2="84"/><circle cx="130" cy="84" r="2.5"/>
            <line x1="84" y1="168" x2="130" y2="262"/><circle cx="130" cy="262" r="2.5"/>
          </g>
          <text class="lbl" x="350" y="51">Casing (trim)</text>
          <text class="lbl" x="350" y="117">Jamb (frame)</text>
          <text class="lbl" x="350" y="155">Handle</text>
          <text class="lbl" x="350" y="215">Striker</text>
          <text class="lbl" x="350" y="275">Slab (door leaf)</text>
          <text class="lbl" x="78" y="169" text-anchor="end">Hinges</text>
          <text class="lbl sm" x="24" y="308">Floor</text>
        </svg>
        <figcaption>Front view of a single swing door, as it looks from the room.</figcaption>
      </figure>
      <div class="tablewrap"><table><thead><tr><th>Word</th><th>What it means</th></tr></thead><tbody>
        <tr><td>Slab (leaf)</td><td>The door panel itself, the part that moves.</td></tr>
        <tr><td>Jamb (frame)</td><td>The frame fixed in the wall opening. The hinges attach the slab to it.</td></tr>
        <tr><td>Casing (trim)</td><td>The decorative boards around the opening on both sides. They cover the gap between the jamb and the wall.</td></tr>
        <tr><td>Extension</td><td>A flat board added to the jamb when the wall is thicker than the frame, so the frame covers the whole wall.</td></tr>
        <tr><td>Striker</td><td>The plate or magnet in the jamb that the latch or magnetic lock catches on.</td></tr>
        <tr><td>Threshold</td><td>The strip at the bottom of an exterior door frame that seals against weather.</td></tr>
        <tr><td>Sidelite / transom</td><td>A fixed glass panel beside the door (sidelite) or above it (transom).</td></tr>
        <tr><td>Astragal</td><td>The strip that covers the gap where the two leaves of a double door meet. It comes in the frame packaging.</td></tr>
        <tr><td>Flush bolt</td><td>A bolt in the edge of the inactive leaf of a double door that holds it shut at the top and floor. The leaf without flush bolts is the active leaf.</td></tr>
      </tbody></table></div>

      ${fact("orange", "A 36 x 96 interior door weighs about 75 lbs. An aluminium entry door with its frame weighs about 200 lbs, so always plan two people to move one.")}

      <h2>How doors open</h2>
      <p>Most of our models come in several opening types. On the website, the same design can be switched between them on the product page.</p>
      <div class="tablewrap"><table><thead><tr><th>Opening type</th><th>How it works</th><th>Typical use</th></tr></thead><tbody>
        <tr><td>Swing (single or double)</td><td>Hinged on one side and swings open.</td><td>Bedrooms, bathrooms, offices, entries</td></tr>
        <tr><td>French</td><td>Swing doors with glass, usually in pairs.</td><td>Living rooms, dining rooms, patios</td></tr>
        <tr><td>Pocket (single or double)</td><td>Slides into a cavity inside the wall and disappears.</td><td>Tight spaces where a swing door would block the room</td></tr>
        <tr><td>Barn (single or double)</td><td>Hangs from a rail on the wall and slides across the opening. A double barn is two doors on one rail.</td><td>Pantries, bedrooms, open-plan spaces</td></tr>
        <tr><td>Barn bypass</td><td>Two barn doors on separate rails that slide past each other.</td><td>Wide openings, closets</td></tr>
        <tr><td>Bypass</td><td>Two or more doors on tracks inside the opening that slide past each other.</td><td>Closets</td></tr>
        <tr><td>Bi-fold</td><td>Panels hinged together that fold open in pairs.</td><td>Closets, laundry, pantries</td></tr>
        <tr><td>Hidden / frameless</td><td>A metal frame set into the wall, so the door sits flush with the wall and has no visible trims.</td><td>Modern interiors, doors meant to disappear</td></tr>
        <tr><td>Pivot</td><td>Turns on a pivot at the top and bottom instead of side hinges. Usually a custom order.</td><td>Living spaces, very wide openings</td></tr>
        <tr><td>Patio</td><td>Large glass panels that slide open. Both panels slide.</td><td>Back doors to decks and gardens</td></tr>
      </tbody></table></div>
      ${fact("blue", "RAL 9003 is the international paint code behind our White Silk finish. Designers sometimes ask for the RAL code to match walls or cabinets.")}

      <h2>Which way it swings</h2>
      <p>United Porte names the swing as seen from <b>outside</b>: the side you stand on as you walk in through the door. Left or right is the side the hinges are on. In or out is whether the door opens away from you or toward you.</p>
      <div class="plans">
        <figure>${plan("L", "in")}<figcaption><b>Left inswing</b>Hinges left, opens away from you</figcaption></figure>
        <figure>${plan("R", "in")}<figcaption><b>Right inswing</b>Hinges right, opens away from you</figcaption></figure>
        <figure>${plan("L", "out")}<figcaption><b>Left outswing</b>Hinges left, opens toward you</figcaption></figure>
        <figure>${plan("R", "out")}<figcaption><b>Right outswing</b>Hinges right, opens toward you</figcaption></figure>
      </div>
      <p style="font-size:14px;color:var(--muted)">Top view. You are standing on the outside, at the bottom of each drawing. The black dot is the hinge.</p>
      <div class="rule"><strong>Double doors: the active leaf</strong><p>The active leaf is the one <b>without</b> the flush bolts; it is the one you open first. Describe regular double doors the same way as single doors, from outside. <b>Patio doors are the exception:</b> their active leaf is judged from <b>inside</b> the building. Confirm it in writing on every patio door. A mix-up here once meant replacing three patio door sets.</p></div>
      ${fact("green", "Walk through a right inswing door and look back: from the other side it is a left outswing. Same door, same hinges. Always ask which side the customer is describing it from.")}

      <h2>Sizes</h2>
      <h3>Sizes we offer</h3>
      <p>These are the sizes in the website size grid. A few models offer fewer sizes, and any other size is a custom order.</p>
      <div class="tablewrap"><table><thead><tr><th>Door</th><th>Widths (in.)</th><th>Heights (in.)</th></tr></thead><tbody>
        <tr><td>Single swing, pocket, barn, hidden</td><td class="num">18, 24, 28, 30, 32, 36, 42</td><td class="num">80, 84, 96</td></tr>
        <tr><td>Double swing, double pocket, double barn, barn bypass, bypass, bi-fold</td><td class="num">36, 48, 56, 60, 64, 72, 84</td><td class="num">80, 84, 96</td></tr>
        <tr><td>Double bi-fold</td><td class="num">72, 96</td><td class="num">80, 84, 96</td></tr>
        <tr><td>Interior pivot</td><td class="num">30, 32, 36, 42</td><td class="num">80, 84, 96, 108</td></tr>
        <tr><td>Exterior single</td><td class="num">32, 36 (30 on some models)</td><td class="num">80; 96 on some models</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Exterior heights</strong><p>Exterior doors are 80 in., and 96 in. on some models. Taller openings, such as 108, 110 and 112 in., are made by adding a transom above the door, not with a taller door.</p></div>
      <h3>Thickness</h3>
      <ul class="plain">
        <li>Interior door thickness: 1 9/16 in. (40 mm). Frameless doors are 42 mm. We do not make 1 3/4 in. or 2 in. thick doors.</li>
        <li>Interior frame depth: 4 9/16 in.</li>
      </ul>
      <h3>Which width goes where</h3>
      <div class="tablewrap"><table><thead><tr><th>Room</th><th>Common door width</th></tr></thead><tbody>
        <tr><td>Closet, linen, pantry</td><td class="num">24 in.</td></tr>
        <tr><td>Bathroom</td><td class="num">28 to 30 in.</td></tr>
        <tr><td>Bedroom</td><td class="num">30 to 32 in.</td></tr>
        <tr><td>Office, laundry</td><td class="num">32 in.</td></tr>
        <tr><td>Living areas, main entry</td><td class="num">36 in.</td></tr>
      </tbody></table></div>
      <div class="code">
        <strong>What building code asks for</strong>
        <p>The US residential code (IRC R311.2) requires every home to have at least one side-hinged exterior door with at least <b>32 in. of clear width</b> when open at 90° and <b>78 in. of clear height</b> from the threshold to the stop. A 32 in. door does not give 32 in. of clear width, because the open door and the stop take up space. That is why main entries are usually 36 in. <a href="https://aibd.org/egress-doors/" target="_blank" rel="noopener">Source: AIBD</a></p>
      </div>
      <h3>Rough opening formulas</h3>
      <p>The rough opening is the hole in the wall before the frame goes in. Start from the door size (width W x height H):</p>
      <div class="tablewrap"><table><thead><tr><th>Opening type</th><th>Rough opening width</th><th>Rough opening height</th></tr></thead><tbody>
        <tr><td>Swing (single or double)</td><td class="num">W + 2 in.</td><td class="num">H + 1 1/2 in.</td></tr>
        <tr><td>Hidden</td><td class="num">W + 3 3/4 in.</td><td class="num">H + 2 1/4 in.</td></tr>
        <tr><td>Pocket</td><td class="num">2 x W + 1 in.</td><td class="num">H + 4 1/2 in.</td></tr>
        <tr><td>Barn</td><td class="num">W − 2 in.</td><td class="num">H − 1 in.</td></tr>
        <tr><td>Bypass</td><td class="num">See product page</td><td class="num">H + 2 1/2 in.</td></tr>
        <tr><td>Bi-fold</td><td class="num">See product page</td><td class="num">H + 2 7/8 in.</td></tr>
        <tr><td>Exterior</td><td class="num">W + 2 1/2 in.</td><td class="num">H + 2 1/2 in.</td></tr>
      </tbody></table></div>
      <p><b>Example:</b> a 30 x 80 in. swing door needs a 32 x 81 1/2 in. rough opening. The same door as a barn door needs only 28 x 79 in., because the barn door overlaps the opening.</p>
      ${fact("dark", "Our interior doors are 1 9/16 in. (40 mm) thick. That is thicker than the 1 3/8 in. doors common in US home stores.")}

      <h2>Cores and finishes</h2>
      <h3>What is inside</h3>
      <div class="tablewrap"><table><thead><tr><th>Core</th><th>What to tell the customer</th></tr></thead><tbody>
        <tr><td>Honeycomb</td><td>Lighter door. Easier to trim to size.</td></tr>
        <tr><td>Solid core</td><td>Heavier and quieter, with better sound insulation.</td></tr>
        <tr><td>Exterior doors</td><td>Insulated with an expanded polystyrene (EPS) core. Call it EPS, not polyurethane; they are different materials.</td></tr>
      </tbody></table></div>
      <h3>What is on the surface</h3>
      <div class="tablewrap"><table><thead><tr><th>Finish</th><th>What it is</th><th>Can the customer change it?</th></tr></thead><tbody>
        <tr><td>Painted (for example White Silk)</td><td>Factory paint.</td><td>Can be repainted; adhesion is not guaranteed.</td></tr>
        <tr><td>Eco-veneer (film)</td><td>A factory film with a wood or color look.</td><td>Cannot be stained.</td></tr>
        <tr><td>Laminate</td><td>A hard, wipeable laminated surface.</td><td>Cannot be repainted.</td></tr>
        <tr><td>Primed</td><td>A base coat only, ready for paint.</td><td>Must be painted after installation. Primer is not a finish and is not covered by the finish warranty.</td></tr>
      </tbody></table></div>

      <h2>Hardware words</h2>
      <h3>Handle function</h3>
      <div class="tablewrap"><table><thead><tr><th>Function</th><th>What it does</th><th>Typical room</th></tr></thead><tbody>
        <tr><td>Passage</td><td>Opens and closes, no lock. Comes with a standard set.</td><td>Closets, hallways, living rooms</td></tr>
        <tr><td>Privacy</td><td>Locks from inside with a turnknob.</td><td>Bathrooms, bedrooms</td></tr>
        <tr><td>Entry</td><td>Locks with a key.</td><td>Offices, storage, exterior doors</td></tr>
        <tr><td>Smart</td><td>Fingerprint or keypad. Needs a smart handle.</td><td>Front doors, home offices</td></tr>
      </tbody></table></div>
      <h3>Other terms</h3>
      <div class="tablewrap"><table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody>
        <tr><td>USA handle</td><td>Uses a standard spring latch.</td></tr>
        <tr><td>Europe handle</td><td>Uses a quiet magnetic lock. Needs a magnetic lock and a magnetic striker.</td></tr>
        <tr><td><code>CYL</code> / <code>WC</code></td><td>The part under the handle. <code>CYL</code> is a key cylinder (entry). <code>WC</code> is a turnknob (privacy).</td></tr>
        <tr><td>Butterfly hinge</td><td>A visible hinge mounted on the surface. Included with a standard set.</td></tr>
        <tr><td>Concealed hinge</td><td>Hidden inside the door and frame when closed. An upgrade.</td></tr>
        <tr><td>Mortise</td><td>The cut-out in the door edge where the lock or latch sits. Doors ship undrilled; this cut is made only when the customer pays for it.</td></tr>
        <tr><td>Canopy</td><td>A roof or overhang above an exterior door. Required to keep the exterior door warranty.</td></tr>
      </tbody></table></div>

<h2>Reading a product name</h2>
      <p>Our product names follow a pattern. Learn to read them and you can find any door quickly in 1C and on the website.</p>
      <div class="code"><strong>Example: Planum 0010 Ginger Ash 32x80 ID</strong><p>Planum = collection. 0010 = model number. Ginger Ash = finish. 32x80 = size in inches (width x height). ID = door type code: a single swing door.</p></div>
      <div class="tablewrap"><table><thead><tr><th>Type code</th><th>Meaning</th></tr></thead><tbody>
        <tr><td>ID / DD</td><td>Single swing / double swing</td></tr>
        <tr><td>PD / DP</td><td>Pocket / double pocket</td></tr>
        <tr><td>BD / DB</td><td>Barn / double barn (-B black, -S silver hardware)</td></tr>
        <tr><td>BBB</td><td>Bypass barn</td></tr>
        <tr><td>DBD</td><td>Bypass closet</td></tr>
      </tbody></table></div>

      <h2>Exterior door parts</h2>
      <div class="tablewrap"><table><thead><tr><th>Part</th><th>What it does</th></tr></thead><tbody>
        <tr><td>Threshold</td><td>The sill at the bottom of the frame. Some models have a tall threshold; a drain hole lets water out.</td></tr>
        <tr><td>Climatic drop seal</td><td>A seal at the bottom of the door that drops when it closes. Free with exterior doors.</td></tr>
        <tr><td>Weather seal (gasket)</td><td>The rubber in the frame. Replacement sealant is sold by the meter.</td></tr>
        <tr><td>Striker and strike plate</td><td>Where the lock bolts go into the frame. Adjusting it fixes most closing problems.</td></tr>
        <tr><td>Cylinder</td><td>The key part of the lock, with a turnknob inside.</td></tr>
        <tr><td>Sidelite connector</td><td>Joins a sidelite to the door frame.</td></tr>
        <tr><td>Exterior trims and extensions</td><td>Separate products. An extension pack has 3 pieces: two sides and a top.</td></tr>
      </tbody></table></div>

      <h2>Glass</h2>
      <ul class="plain">
        <li>Large glass panels are tempered. Small decorative inserts are not.</li>
        <li>Glass is never sold on its own. Cracked glass means a new slab.</li>
        <li>When a glass door is cut to size, only the solid parts change; the glass stays the same size, so cuts near the glass are risky.</li>
        <li>Frosted glass gives privacy and light; clear glass shows the room; mirror doors make a small room look bigger.</li>
      </ul>
      ${fact("blue", "Doors made at different times can differ slightly in thickness or color. Every door has a factory sticker; its photo lets the factory match a replacement exactly.")}
      <h2>Hands-on tasks</h2>
      ${tasks("m2", [
        "In the showroom, point to the slab, jamb, casing, hinges and striker on a display door.",
        "Open the size grid on one interior product page and switch between the 80, 84 and 96 in. heights.",
        "Work out the rough opening for a 30 x 80 in. swing door and a 30 x 80 in. pocket door, then check both against the product pages.",
        "On the website, open one interior door and find the swing option and the Recommended opening.",
        "Pick five doors in 1C and read their names aloud: collection, model, finish, size and type.",
        "Find the factory sticker on a showroom door and photograph it."
      ])}

      <h2>Quiz</h2><p>Pick an answer to see why it is right or wrong.</p>
      ${quiz([
        { q: "Which part is fixed in the wall opening and holds the hinges?", o: ["Casing", "Jamb", "Slab", "Threshold"], a: 1, why: "The jamb is the frame in the opening. The casing is the decorative trim around it." },
        { q: "What rough opening does a 30 x 80 in. single swing door need?", o: ["30 x 80 in.", "32 x 81 1/2 in.", "31 x 81 in.", "28 x 79 in."], a: 1, why: "Swing door: width + 2 in., height + 1 1/2 in. 28 x 79 would be the barn door opening." },
        { q: "Standing outside, the hinges are on the right and the door opens away from you. What is it?", o: ["Right inswing", "Left inswing", "Right outswing", "Left outswing"], a: 0, why: "Hinges on the right and opening away from you, seen from outside, is a right inswing." },
        { q: "On a patio door, which side do you judge the active leaf from?", o: ["Outside", "Inside", "Either side", "The hinge side"], a: 1, why: "Patio doors are judged from inside. Regular double doors are described from outside, like single doors." },
        { q: "On a double door, which leaf is the active one?", o: ["The one with the flush bolts", "The one without the flush bolts", "Always the left one", "Always the right one"], a: 1, why: "The flush bolts hold the inactive leaf shut. The active leaf has none." },
        { q: "A customer wants a bathroom door that locks from inside. Which function?", o: ["Passage", "Privacy", "Entry", "Dummy"], a: 1, why: "Privacy locks from inside with a turnknob. Entry locks with a key." },
        { q: "Does a standard door arrive with the handle and lock holes already cut?", o: ["Yes, always", "Only on exterior doors", "No. Doors ship undrilled unless the customer pays for the pre-cut", "Only on white doors"], a: 2, why: "Every door ships undrilled. Cuts are made only when the customer pays for them." },
        { q: "Under the US residential code, what clear width must the main exit door give?", o: ["28 in.", "30 in.", "32 in.", "36 in."], a: 2, why: "IRC R311.2 asks for at least 32 in. of clear width with the door open at 90°, which is why main entries are usually 36 in. doors." },
        { q: "A customer buys a primed door. What must you tell them?", o: ["It is ready to install as is", "It must be painted after installation", "It can be stained", "It has a 2-year finish warranty"], a: 1, why: "Primer is only a base coat. The door must be painted, and primer is not covered by the finish warranty." },
        { q: "In \"Planum 0010 Ginger Ash 32x80 ID\", what does ID mean?", o: ["Interior door finish", "A single swing door", "Inswing direction", "Ink-dyed"], a: 1, why: "ID is the type code for a single swing door." },
        { q: "A customer cracked the glass in a door. What do we sell?", o: ["Replacement glass", "A new slab", "A glass repair kit", "Nothing"], a: 1, why: "Glass is not sold separately; it means a new slab." }
      ])}
      ${completeBox("m2")}${pager("m2")}`;
  };

  PAGES.m3 = function () {
    return `<p class="eyebrow">Part A · Module 3</p><h1>Product lines</h1>
      <div class="meta"><span><b>Time</b> about 65 min</span><span><b>Ends with</b> 11-question quiz</span></div>
      <p class="lead">What each product line offers, the upgrades customers ask about, the hardware rules that cause wrong orders, and the things we cannot make.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Walk a customer through the main upgrades on interior swing, pocket, barn and hidden doors.</li>
        <li>Explain the difference between our two exterior door types.</li>
        <li>Match a handle to the right lock and know which handles need extra parts.</li>
        <li>Describe our windows, kitchens, vanities and add-ons.</li>
        <li>Say no early when a customer asks for something we do not make.</li></ul></div>

      <h2>Interior doors</h2>
      <p>Every interior design can be filtered on the website by style, color, glass and room. Learn these words, because customers use them.</p>
      <div class="tablewrap"><table><thead><tr><th>Filter</th><th>Choices</th></tr></thead><tbody>
        <tr><td>Style</td><td>Modern, classic, luxury, French, louvered</td></tr>
        <tr><td>Glass</td><td>Frosted, clear, mirror, or no glass</td></tr>
        <tr><td>Color</td><td>White, black, grey, brown, green, blue, yellow</td></tr>
        <tr><td>Core</td><td>MDF, laminate, solid core</td></tr>
        <tr><td>Room</td><td>Closet, bathroom, bedroom, laundry, pantry, kitchen, office</td></tr>
      </tbody></table></div>

      <h3>Upgrades by door type</h3>
      <p>These are the options customers pick on the product page. Prices are on each page; Module 5 covers quoting.</p>
      <div class="tablewrap"><table><thead><tr><th>Door type</th><th>Options to offer</th></tr></thead><tbody>
        <tr><td>Swing</td><td>Handle and lock type; concealed hinges instead of butterfly hinges; Flat System frame (trims sit flush with the door on the outswing side); fluted moldings with rosettes or crown moldings; automatic bottom seal; magnetic floor stopper; ventilation slots; custom size.</td></tr>
        <tr><td>Pocket</td><td>Hardware for a 2x4 or a 2x6 wall; jamb for the wall; soft close; floor guide groove; glass type.</td></tr>
        <tr><td>Barn</td><td>Rail color (black, silver, gold, white); soft close; floor guide groove; glass type; hidden barn hardware.</td></tr>
        <tr><td>Hidden</td><td>Frame color (silver or black); mounting plates and mesh; concealed hinge color; magnetic lock color; heights up to 108 in.</td></tr>
        <tr><td>Bypass</td><td>Two-door or three-door sets; Fourpass hardware for four-door closets.</td></tr>
        <tr><td>Bi-fold</td><td>Single set or double set.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Ask before you order</strong><p><b>Double barn</b> is two doors on one rail that open to the sides. <b>Barn bypass</b> is two doors on separate rails that slide past each other. They look alike in photos. Confirm which one the customer means on every barn order.</p></div>
      <h3>Good to know</h3>
      <ul class="plain">
        <li>Pocket hardware for 2x4 and 2x6 walls is not interchangeable. Ask how the wall is framed.</li>
        <li>Barn doors with hidden ("magic") hardware have no bottom roller, so they are not a good fit for uneven floors.</li>
        <li>Bypass rails must be fixed into a solid header or blocking. A plain drywall ceiling is not enough.</li>
        <li>Primed hidden doors must be painted after installation.</li>
        <li>A hidden door can be ordered with no handle and no cut-out at all.</li>
        <li>Fire-rated doors are outswing only.</li>
        <li>We do not sell locks for barn doors.</li>
      </ul>
      ${fact("orange", "Our tallest hidden doors are 108 in. That is 9 feet of door, taller than the 8 ft ceilings in many homes, with no trim around it.")}

      <h2>Exterior doors</h2>
      <p>Our exterior doors are made by VDOM. They come in two constructions. Both can be ordered with sidelites, a transom, or both.</p>
      <div class="tablewrap"><table><thead><tr><th></th><th>Metal-aluminium</th><th>Metal-plastic (PVC)</th></tr></thead><tbody>
        <tr><td>Build</td><td>Aluminium frame with an 18 mm thermal break, steel sheets and an insulated EPS core.</td><td>Metal and plastic frame with no wood at all. Will not rust.</td></tr>
        <tr><td>Best for</td><td>Main entries where looks and security matter most.</td><td>Wet or flood-prone locations.</td></tr>
        <tr><td>Watch out</td><td>Heavy: about 200 lbs with the frame. Plan two people for delivery and installation.</td><td>About 32 in. of clear opening whatever the listed size. Cannot be made 96 in. tall without a transom.</td></tr>
      </tbody></table></div>
      <h3>Sidelites, transoms and patio doors</h3>
      <ul class="plain">
        <li>Sidelite options: none, single, double, transom, single with transom, double with transom.</li>
        <li>Sidelites are fixed glass. We do not offer sidelites that open.</li>
        <li>A door with two sidelites is handled and priced as a double door.</li>
        <li>Patio doors: both panels slide.</li>
        <li>Exterior trims and extensions are a separate product from the door.</li>
      </ul>
      <div class="rule"><strong>Two things to say on every exterior sale</strong><p>1. The door needs a canopy or overhang above it to keep the warranty. 2. The climatic drop seal for the bottom of the door is free; offer it.</p></div>
      <div class="code"><strong>Florida customers</strong><p>We do not have a Florida product approval number yet. Do not call any of our doors "hurricane rated" or quote an approval code.</p></div>

      <h2>Hardware</h2>
      <div class="tablewrap"><table><thead><tr><th>Handle type</th><th>How it locks</th><th>Example names</th></tr></thead><tbody>
        <tr><td>USA handles</td><td>Standard spring latch</td><td>New York, London, Milan, Praha, Warsaw, Stockholm</td></tr>
        <tr><td>Europe handles</td><td>Magnetic lock</td><td>Portland, Kyiv, Metro, Miami, Palermo, Paris, Turin, Verona, Dubai, Berlin, Dallas, Vero, Boston, Rio, Toronto</td></tr>
        <tr><td>Smart handles</td><td>Fingerprint or keypad</td><td>Monaco (fingerprint)</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Hardware rules that prevent wrong orders</strong><p>Europe handles need a magnetic lock and a magnetic striker. Pulls on pocket and bypass doors are cut through the door, so a four-door closet needs 8 pulls, not 4. Praha is the only modern handle that is not reversible.</p></div>
      <ul class="plain">
        <li>Hinges: butterfly hinges come with the set; concealed and self-closing concealed hinges are upgrades.</li>
        <li>Smart handles are not installed at the factory. The customer or installer fits them, which takes a few minutes.</li>
        <li>Barn pull handles come in gold, silver and black only.</li>
      </ul>
      ${fact("blue", "Our kitchen cabinet hinges are soft-close and rated for 30,000 open-and-close cycles. That is about 8 openings a day for 10 years.")}

      <h2>Windows, kitchens, vanities and add-ons</h2>
      <div class="tablewrap"><table><thead><tr><th>Line</th><th>Brand</th><th>What to know</th></tr></thead><tbody>
        <tr><td>Windows</td><td>Armalux, VDOM</td><td>Built to size in a builder on the product page: 32 to 86 in. wide, 32 to 118 in. tall. Choose the profile series, colors, glass (standard, safety or shockproof) and a mosquito net. Made to order in 12 to 16 weeks. Installation available.</td></tr>
        <tr><td>Kitchens</td><td>Wallkitchens</td><td>Collections: Timeless White, Fashion Gray, Modern Black, Modern Wood. Ships flat-packed. Soft-close hinges, Hettich assembly hardware, E1 low-emission panels.</td></tr>
        <tr><td>Vanities</td><td>Bath Oasis</td><td>Collections include Luxury, Comfort, Manhattan, Niagara, Elite, Wave, Delux, Woodmix, Ostin, Dune and Edison. Faucet included. Matching mirrors, including LED models.</td></tr>
        <tr><td>Glass partition walls</td><td>See product page</td><td>Glass walls to divide a room, with or without a swing door.</td></tr>
        <tr><td>Baseboards</td><td>Armalux</td><td>Packs of eight 8 ft pieces, 3.27 or 4.25 in. tall. White, black matte, light grey oak, Nebraska grey, Nordic white.</td></tr>
        <tr><td>Wall panels</td><td>Sartodoors</td><td>Decorative wood slat panels.</td></tr>
      </tbody></table></div>
      <p>Vanity and kitchen installation goes through ${who("bath")} (head of Bath Oasis). Door finish samples are free; the customer pays $10 for delivery. PDF catalogs for every line are on <a href="https://unitedporte.us/catalogs" target="_blank" rel="noopener">unitedporte.us/catalogs</a>.</p>
      ${fact("green", "A pair of our wall cabinet hangers is rated to hold 100 kg, about 220 lbs. Hang them into solid studs or blocking to get that strength.")}

      <h2>Locks, cylinders and keys</h2>
      <div class="tablewrap"><table><thead><tr><th>Topic</th><th>Know this</th></tr></thead><tbody>
        <tr><td>Key sets</td><td>Exterior cylinders come with 5 keys as standard. Bigger sets are an upgrade: the 20-key set is about +$199. The 10-key set is no longer available.</td></tr>
        <tr><td>Cylinder length</td><td>It depends on the door. All metal-plastic doors take the same cylinder; aluminium door cylinders vary by model. Check the model before ordering a replacement.</td></tr>
        <tr><td>Lock generations</td><td>Newer doors use an updated lock body that doesn't swap with older ones. For a replacement lock on an older door, ask for photos of the latch first.</td></tr>
        <tr><td>Wrong cover color</td><td>Cylinder covers and turnknobs are cheap to send. Replace the covers, not the whole handle set.</td></tr>
        <tr><td>Smart and fingerprint locks</td><td>For our exterior doors, recommend only our own smart locks. They arrive in their own box and are not pre-installed. Fitting one is a separate job from installing the door.</td></tr>
        <tr><td>"The key won't turn" on a metal-plastic door</td><td>Lift the handle up first, then turn the key.</td></tr>
      </tbody></table></div>

      <h3>Hidden doors: the details</h3>
      <ul class="plain">
        <li>Hidden doors hang on concealed hinges; no hinge covers are needed.</li>
        <li>The Wave hidden handle needs its own lock. It does not fit the regular magnetic lock.</li>
        <li>A hidden door can be supplied with no handle and no cut-out. Add a comment and leave out the pre-cut.</li>
        <li>Right inswing and left outswing hidden doors are built differently and have different rough openings. Confirm the swing in writing.</li>
        <li>Primed hidden doors must be painted after installation.</li>
      </ul>

      <h2>What we cannot make</h2>
      <p>Saying no early saves the customer time and saves you a cancelled order.</p>
      <div class="tablewrap"><table><thead><tr><th>Request</th><th>What to offer instead</th></tr></thead><tbody>
        <tr><td>Prehung double doors or prehung hidden doors</td><td>The standard set, assembled on site.</td></tr>
        <tr><td>Doors 1 3/4 in. or 2 in. thick</td><td>Our 1 9/16 in. (40 mm) doors.</td></tr>
        <tr><td>Rounded or arched doors</td><td>A rectangular design; arched shapes are not available.</td></tr>
        <tr><td>Tri-fold doors</td><td>Bi-fold or bypass.</td></tr>
        <tr><td>Sidelites that open</td><td>A double door.</td></tr>
        <tr><td>A 96 in. metal-plastic door</td><td>An 80 in. door with a transom, or a metal-aluminium door.</td></tr>
        <tr><td>Glass sold without the door</td><td>A replacement slab.</td></tr>
        <tr><td>Cutting or drilling a customer's own doors</td><td>Our doors with the cuts ordered from the factory.</td></tr>
        <tr><td>Custom handle positions</td><td>Standard handle height.</td></tr>
        <tr><td>Splitting a trim box or a wood slat pack</td><td>The full pack.</td></tr>
      </tbody></table></div>

<h2>Barn and sliding hardware facts</h2>
      <div class="tablewrap"><table><thead><tr><th>Topic</th><th>Know this</th></tr></thead><tbody>
        <tr><td>Double barn vs bypass barn</td><td>Double barn: two doors on one rail, opening to each side. Bypass barn: two doors passing on separate rails. The wall brackets show which one it is.</td></tr>
        <tr><td>Magic (hidden) barn</td><td>Rail hidden on top of the door, no bottom roller, so it needs a level floor. Most doors can be made magic barn.</td></tr>
        <tr><td>Barn pulls</td><td>Gold, silver and black. Large orders of pulls can arrive in batches, so don't promise a date.</td></tr>
        <tr><td>Barn locks</td><td>We don't sell barn door locks.</td></tr>
        <tr><td>Bypass floor guide</td><td>One comes in each set.</td></tr>
        <tr><td>Four-door bypass</td><td>Uses a long four-track set; the rails need solid blocking above.</td></tr>
        <tr><td>Bifold</td><td>A swing door can be converted to a bifold with a bifold hardware set.</td></tr>
      </tbody></table></div>

      <h2>Pivot doors</h2>
      <ul class="plain">
        <li>Pivot doors are generally a custom order; quote the factory time.</li>
        <li>A wide pivot is one large door that turns on a pivot point, not a double door.</li>
        <li>Interior pivot hardware ships separately from the slab.</li>
        <li>Smart and digital locks have been fitted to pivot doors.</li>
      </ul>

      <h2>Finishes and color questions</h2>
      <div class="tablewrap"><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
        <tr><td>Can I paint or stain it?</td><td>Painted white doors can be repainted by the customer, with no guarantee. Laminated and film finishes can't be painted or stained.</td></tr>
        <tr><td>Can the interior doors match my front door exactly?</td><td>No. They're made in different factories with different coatings. Show the closest finish samples side by side.</td></tr>
        <tr><td>Can you do a custom color on an exterior door?</td><td>A custom film can be applied in New Jersey, which is much faster than a factory order. Get a quote from ops.</td></tr>
        <tr><td>Why do my two doors look different?</td><td>Primed versus finished, or gloss versus matte, look different. Doors from different batches can vary slightly; check the stickers.</td></tr>
        <tr><td>The website photo looks different from the sample.</td><td>The showroom sample is the current finish. Screens change colors; send a free sample.</td></tr>
      </tbody></table></div>

      <h2>When the model is out of stock</h2>
      <ol class="steps">
        <li>Check the Waiting column in 1C for the next arrival, and confirm with ops.</li>
        <li>Offer two similar in-stock models in the same style and finish.</li>
        <li>Ask whether a larger stock door can be cut down to the size.</li>
        <li>If they prefer to wait, reserve it as soon as it arrives and keep them updated.</li>
      </ol>
      <h2>Hands-on tasks</h2>
      ${tasks("m3", [
        "In the showroom, compare a USA handle and a Europe handle on display doors and open both.",
        "Find a double barn and a barn bypass on the website and explain the difference to your trainer.",
        "Open the window builder on a window product page and change the size and glass.",
        "Open one Bath Oasis vanity page and one Wallkitchens cabinet page and read what is included.",
        "Download the interior and exterior door catalogs from unitedporte.us/catalogs.",
        "Find a magic barn door in the showroom and explain why it needs a level floor.",
        "Put an interior and an exterior finish sample side by side and describe the difference to your trainer."
      ])}

      <h2>Quiz</h2><p>Pick an answer to see why it is right or wrong.</p>
      ${quiz([
        { q: "A customer picks a Europe handle. What else must be on the order?", o: ["Nothing", "A magnetic lock and a magnetic striker", "A deadbolt", "Concealed hinges"], a: 1, why: "Europe handles work with a magnetic lock, which needs its own striker in the frame." },
        { q: "A four-door bypass closet. How many pulls?", o: ["4", "2", "8", "6"], a: 2, why: "Pulls are cut through the door, so each door needs one on each face: 8 for four doors." },
        { q: "The wall for a pocket door is framed with 2x6 studs. Which hardware?", o: ["2x4 hardware works too", "2x6 pocket hardware", "Barn hardware", "Any pocket kit"], a: 1, why: "2x4 and 2x6 pocket hardware are not interchangeable." },
        { q: "What is the difference between a double barn and a barn bypass?", o: ["Color only", "Double barn is two doors on one rail; bypass is two doors on separate rails", "Bypass has no handles", "There is none"], a: 1, why: "They look alike, so confirm on every barn order." },
        { q: "A Florida customer asks if our entry door is hurricane rated. What do you say?", o: ["Yes, all of them", "Yes, with the approval code", "We cannot quote a Florida approval or a hurricane rating", "Only the black ones"], a: 2, why: "We do not have a Florida product approval number yet." },
        { q: "A customer wants a 96 in. metal-plastic entry door. What do you offer?", o: ["Order it as a custom", "An 80 in. door with a transom, or a metal-aluminium door", "Cut a taller door down", "A 96 in. PVC slab"], a: 1, why: "Metal-plastic doors cannot be made 96 in. tall without a transom." },
        { q: "Who arranges installation for a vanity?", o: ["Our door installer", "The warehouse", whoText("bath") + " (head of Bath Oasis)", "The customer only"], a: 2, why: "Vanities and kitchens are installed by a separate installer arranged through " + whoText("bath") + "." },
        { q: "A customer received the wrong color cylinder cover. What do you send?", o: ["A new door", "Replacement covers", "A full handle set", "Nothing"], a: 1, why: "Covers and turnknobs are cheap and easy to swap." },
        { q: "A customer wants the Wave hidden handle. What lock does it use?", o: ["The regular magnetic lock", "Its own special lock", "No lock", "A deadbolt"], a: 1, why: "The Wave handle does not fit the regular magnetic lock." },
        { q: "What is the difference between a double barn and a bypass barn?", o: ["Nothing", "Double barn: one rail, doors open to each side. Bypass: separate rails, doors pass each other", "Bypass has no rail", "Double barn has no handles"], a: 1, why: "The wall brackets show which one it is." },
        { q: "Can a laminated door be stained a darker color?", o: ["Yes", "No, laminated and film finishes can't be painted or stained", "Only outdoors", "Only with primer"], a: 1, why: "Only painted white doors can be repainted, with no guarantee." }
      ])}
      ${completeBox("m3")}${pager("m3")}`;
  };

  PAGES.m4 = function () {
    return `<p class="eyebrow">Part A · Module 4</p><h1>Measuring and feasibility</h1>
      <div class="meta"><span><b>Time</b> about 60 min</span><span><b>Ends with</b> 11-question quiz</span></div>
      <p class="lead">How to measure an opening, when a wall needs an extension, how far a door can be cut down, and the checks to run before you take an order.</p>
      <div class="goals"><h3>By the end you can</h3><ul>
        <li>Measure an opening and a wall the way we do.</li>
        <li>Decide when an extension is needed and quote it correctly.</li>
        <li>Know how much a door can be trimmed, and when it cannot.</li>
        <li>Explain the difference between a custom size and a custom order.</li>
        <li>Run the feasibility checklist before every order.</li></ul></div>

      <h2>How to measure</h2>
      <ol class="steps">
        <li><b>Width.</b> Measure the opening at the top, middle and bottom. Use the greatest value.</li>
        <li><b>Height.</b> Measure on the hinge side and on the handle side.</li>
        <li><b>Wall thickness.</b> Measure from one wall face to the other, through the opening.</li>
        <li><b>Check.</b> Compare with the rough opening formula from Module 2 and the Recommended opening on the product page.</li>
      </ol>
      <p>If the customer is not sure, sell the professional in-home measurement ($75). It costs far less than a door in the wrong size.</p>
      <ul class="plain">
        <li>A rough opening can be up to 1/4 in. off without any problem.</li>
        <li>The gap between the frame and the opening is filled with mounting foam and covered by the trims. Expect about 1 1/2 to 2 in. of allowance in total.</li>
        <li>The frame itself is about 1/2 in. smaller than the recommended opening.</li>
      </ul>

      <h2>Wall thickness and extensions</h2>
      <p>Our interior frame is 4 9/16 in. deep. The trims cover a little more, so most walls need nothing extra.</p>
      <div class="tablewrap"><table><thead><tr><th>Wall thickness</th><th>What you need</th></tr></thead><tbody>
        <tr><td class="num">Thinner than 4 9/16 in.</td><td>A standard frame is deeper than the wall. Offer a hidden door, which fits narrow walls, and check with ops before you sell a standard frame.</td></tr>
        <tr><td class="num">4 9/16 to 5 1/4 in.</td><td>Standard frame and trims. No extension.</td></tr>
        <tr><td class="num">5 1/2 in. and over</td><td>Extension needed.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Extensions are two lines</strong><p>An extension needs the material (+$140 on the product page) and the installation labor (+$20 on the installation price list). Put both on the order.</p></div>
      ${fact("orange", "An extension board is only about 1/2 in. (10 mm) thick. It closes the gap across the whole wall so the frame looks built in.")}

      <h2>Cutting a door to size</h2>
      <p>The Custom Size service cuts one of our stock doors down to the customer's size. It takes about 1 to 5 business days.</p>
      <ul class="plain">
        <li>Price: $75 for a standard or pocket door, $150 for a hidden door.</li>
        <li>Maximum size: under 42 x 96 in.</li>
        <li>Write the exact finished <b>slab</b> size in the order comments, for every door. Never write the opening size.</li>
        <li>If the door size changes, the frame and trims must change too.</li>
      </ul>
      <h3>How far a door can be cut</h3>
      <div class="tablewrap"><table><thead><tr><th>Cut</th><th>Limit</th></tr></thead><tbody>
        <tr><td>Height</td><td>At least 2 in. on all interior doors. From 80 in., cutting to 76 or 75 in. is fine; 74 in. can ruin the door.</td></tr>
        <tr><td>Width, with a lock</td><td>About 3/4 in. at most. Cut more and the lock no longer fits.</td></tr>
        <tr><td>Width, flush doors without a lock</td><td>Flush models such as 0010, 0020, 0770, 0990 and EGO 5000 can go down to about 9 3/4 in.</td></tr>
        <tr><td>Glass doors</td><td>Only the glass area changes; the frame rails stay the same. A cut close to the glass can damage the door.</td></tr>
        <tr><td>Models that cannot be cut</td><td>0040 cannot be cut in height. 8831 cannot go down to 73 in. Panel doors such as 4111 cannot be cut much.</td></tr>
      </tbody></table></div>
      <div class="rule"><strong>Before you cut</strong><p>A cut door can never be returned. Cutting also changes how the grain looks, so on a job where doors are seen side by side, cut all of them or none. On gloss doors the cut edge comes out matte.</p></div>
      ${fact("blue", "Honeycomb-core doors are the easiest to cut, because the core is a light honeycomb with solid wood only around the edges.")}

      <h2>Custom size or custom order?</h2>
      <div class="tablewrap"><table><thead><tr><th></th><th>Custom size</th><th>Custom order</th></tr></thead><tbody>
        <tr><td>What it is</td><td>A stock door cut down at our facility</td><td>A door made at the factory to the customer's size or design</td></tr>
        <tr><td>Lead time (estimate)</td><td>1 to 5 business days</td><td>3 to 4 months</td></tr>
        <tr><td>Price</td><td>$75 or $150 on top of the door</td><td>Factory quote; the extra cost varies by model</td></tr>
        <tr><td>Returnable</td><td>No</td><td>No</td></tr>
      </tbody></table></div>
      <p>The website can show "1 to 10 business days" on a size that is really a custom order. For any size that is not standard, confirm with ops before you promise a date.</p>
      ${busy()}

      <h2>Booking a measurement or installation visit</h2>
      <ol class="steps">
        <li><b>Take payment first.</b> The measurement visit is $75 and is paid before it is scheduled.</li>
        <li><b>Check availability</b> with ${who("repairs")} for the date and time window.</li>
        <li><b>Confirm with the customer,</b> then enter it in the TeamUp calendar: date and time, customer name, phone and address, the installer, what to collect on site, and a reminder to call the customer 30 minutes before arrival.</li>
        <li><b>Stay in touch</b> until the visit is done, and report the finished service so it is shipped in 1C (Module 9).</li>
      </ol>
      <p>For an installation quote without a visit, the installer needs: the order number, the door model and size, the opening size, photos of the opening, and the address. Double-check the address on the invoice; a wrong one sends the installer to the wrong town.</p>
      <div class="rule"><strong>Replacing fire doors or old frames</strong><p>The old doors and frames must be removed, and the floor finished or at least decided, before the final measurement. Buildings may need to approve the demolition first.</p></div>

      <h2>Openings that need extra care</h2>
      <div class="tablewrap"><table><thead><tr><th>Opening</th><th>Check</th></tr></thead><tbody>
        <tr><td>Magic (hidden) barn door</td><td>The door hangs close to the ceiling: about 1/2 to 2 in. from the ceiling to the top of the door, depending on the hardware. No bottom roller, so the floor must be level.</td></tr>
        <tr><td>Heavy barn doors (tall or wide)</td><td>The wall must be strong enough to carry the rail. If the studs are weak, the wall needs reinforcing first, or the door will sag.</td></tr>
        <tr><td>Four-door bypass closet</td><td>The rails must be anchored into a solid header or blocking, not just drywall.</td></tr>
        <tr><td>28 in. exterior door</td><td>The clear opening is only about 25 in.</td></tr>
        <tr><td>Metal-plastic entry door</td><td>The clear opening is about 32 in. whatever the listed size.</td></tr>
        <tr><td>Very narrow walls</td><td>A hidden door fits where a standard frame won't.</td></tr>
      </tbody></table></div>

      <h2>Checklist before every order</h2>
      ${tasks("m4c", [
        "Swing direction confirmed in writing, and the active leaf on double doors (patio doors are judged from inside).",
        "Wall thickness measured. Extension added if the wall is 5 1/2 in. or more.",
        "Rough opening matches the formula and the product page.",
        "Pocket door: the wall cavity is available and you know if it is 2x4 or 2x6.",
        "Barn door: there is clear wall beside the opening for the door to slide, and the floor is level for magic hardware.",
        "Bypass: the ceiling has a solid header for the rail.",
        "Exterior door: there is a canopy or overhang above it.",
        "Metal-plastic door: the customer knows the clear opening is about 32 in.",
        "Custom size: exact slab size written for every door."
      ])}
      ${fact("green", "The factory only needs the finished slab size. Writing the opening size instead is a known way to get a door cut wrong.")}

<h2>Trimming limits by model</h2>
      <p>These are limits the team has confirmed on real orders. Always check with ${who("cuts")} for anything close to a limit.</p>
      <div class="tablewrap"><table><thead><tr><th>Model</th><th>Confirmed</th></tr></thead><tbody>
        <tr><td>0111 (Basic)</td><td>Down to about 72 1/2 in. high</td></tr>
        <tr><td>1422</td><td>80 to 76 in.</td></tr>
        <tr><td>2166</td><td>To 77 in., even 76 in.</td></tr>
        <tr><td>9822</td><td>Only 2 in. off the height</td></tr>
        <tr><td>7001</td><td>42 x 96 down to 39 x 90 in. Very narrow cuts remove the wood the hinges fix into.</td></tr>
        <tr><td>7012</td><td>Like 7001, but cut from the bottom, because of the glass</td></tr>
        <tr><td>3001 Walnut</td><td>36 x 96 to 36 x 84 in. is fine</td></tr>
        <tr><td>0040</td><td>Can't be cut in height at all</td></tr>
        <tr><td>8831</td><td>Can't go down to 73 in.</td></tr>
      </tbody></table></div>
      <p>Width tips: take a little from each side, or more from the hinge side, so the lock still fits. On a door with a lock, trim the side without the lock.</p>

      <h2>Measuring mistakes we see</h2>
      <div class="tablewrap"><table><thead><tr><th>Mistake</th><th>Result</th><th>Prevent it</th></tr></thead><tbody>
        <tr><td>Measuring the old door, not the opening</td><td>Door too small or too big</td><td>Measure the opening, or book the $75 visit</td></tr>
        <tr><td>Expecting the listed size to be the opening</td><td>"The door is the wrong size" complaints</td><td>Explain slab size versus rough opening at quote time</td></tr>
        <tr><td>Forgetting the wall thickness</td><td>Frame doesn't cover the wall</td><td>Measure it; add an extension at 5 1/2 in.</td></tr>
        <tr><td>Bifold sold without explaining it's two slabs</td><td>Customer surprised</td><td>Show the invoice picture and explain the cut</td></tr>
        <tr><td>Floor not finished yet</td><td>Gap or rubbing at the bottom</td><td>Measure after the floor, or know its thickness</td></tr>
      </tbody></table></div>

      <h2>Sidelites and transoms</h2>
      <ul class="plain">
        <li>A transom is as wide as the whole unit below it: sidelite + door + sidelite, plus about 2 in.</li>
        <li>A door with two sidelites is handled and priced as a double.</li>
        <li>Exterior rough opening: add about 2 1/2 in. to both the height and the width of the unit.</li>
      </ul>
      <h2>Hands-on tasks</h2>
      ${tasks("m4", [
        "Measure a showroom opening at the top, middle and bottom, and on both sides for height.",
        "Measure the wall thickness at that opening and decide if it needs an extension.",
        "Go on one in-home measurement with an installer.",
        "Work out the rough opening for a 32 x 84 in. hidden door and check it on the product page.",
        "Write a practice custom size comment for two doors with your trainer.",
        "Look up the trimming limit for three models you sell most, and ask the cuts contact to confirm one of them."
      ])}

      <h2>Quiz</h2><p>Pick an answer to see why it is right or wrong.</p>
      ${quiz([
        { q: "At what wall thickness do you need an extension?", o: ["4 in.", "5 in.", "5 1/2 in.", "7 in."], a: 2, why: "Up to about 5 1/4 in. the frame and trims cover the wall. At 5 1/2 in. an extension is needed." },
        { q: "An extension goes on the order as…", o: ["One line for the material", "One line for labor", "Two lines: material (+$140) and labor (+$20)", "Nothing; it is free"], a: 2, why: "The material is on the product page and the labor is on the installation price list." },
        { q: "The wall is only 3 1/2 in. thick. What do you offer?", o: ["A standard frame", "A hidden door", "A thicker door", "An extension"], a: 1, why: "A standard frame will not fit. Hidden doors fit narrow walls." },
        { q: "What size do you write for a custom size cut?", o: ["The opening size", "The exact finished slab size", "The frame size", "The listed size"], a: 1, why: "The factory needs the exact slab size for every door." },
        { q: "A customer wants an 80 in. door cut to 74 in. What do you say?", o: ["No problem", "That cut can ruin the door; 75 in. is the safe limit", "Only on glass doors", "Order a custom door"], a: 1, why: "Cutting to 76 or 75 in. is fine; 74 in. can ruin the door." },
        { q: "How long does a custom order take?", o: ["1 to 5 business days", "1 to 10 business days", "3 to 4 months", "1 year"], a: 2, why: "Custom orders are made at the factory: quote 3 to 4 months." },
        { q: "What must every exterior door have above it to keep the warranty?", o: ["A light", "A canopy or overhang", "A transom", "A storm door"], a: 1, why: "Without overhead protection, exterior door damage is not covered." },
        { q: "When is a measurement visit scheduled?", o: ["Right away, pay later", "After the $75 is paid", "Only after delivery", "Never"], a: 1, why: "Payment comes first, then the TeamUp booking." },
        { q: "A customer wants a magic barn door. What do you check?", o: ["Nothing special", "Ceiling clearance and a level floor", "The wall color", "The door thickness"], a: 1, why: "It hangs close to the ceiling and has no bottom roller." },
        { q: "Which model can't be cut in height at all?", o: ["0040", "1422", "3001", "7001"], a: 0, why: "0040 can't be trimmed in height." },
        { q: "How wide is a transom over a door with two sidelites?", o: ["Door width only", "Sidelite + door + sidelite, plus about 2 in.", "Twice the door width", "Any width"], a: 1, why: "The transom spans the whole unit below it." }
      ])}
      ${completeBox("m4")}${pager("m4")}`;
  };

