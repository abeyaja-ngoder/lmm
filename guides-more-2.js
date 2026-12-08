// More lessons, part 2. Same shape as guides.js: id, title, summary, category, minutes, updated, sections, faq.

export const MORE_LESSONS_2 = [
  {
    id: "copay-coinsurance-deductible-example",
    title: "Copay, coinsurance, and deductible: a worked example",
    summary: "The three cost-sharing terms on every health plan, shown with one real-style bill so you can see what you will actually pay.",
    category: "health",
    minutes: 8,
    updated: "2025-07-20",
    sections: [
      {
        heading: "The three terms in plain language",
        paragraphs: [
          "A deductible is the amount you pay for covered care before the plan starts sharing costs. A copay is a fixed fee for a specific service, such as $30 for a primary care visit. Coinsurance is a percentage you pay after the deductible, such as 20 percent of the allowed cost of a lab test.",
          "Many plans use all three at once. A visit may have a copay, a lab test may fall under the deductible, and a hospital stay may use coinsurance until you reach the out-of-pocket maximum. Knowing which rule applies to which service is more useful than memorizing the definitions.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Assume a plan with a $2,000 deductible, 20 percent coinsurance after the deductible, and a $30 copay for doctor visits. In March you visit your doctor for $30. Then you have blood work that the plan allows at $400. You pay the full $400 because you have not met the deductible. Your total so far is $430, and $1,570 of the deductible remains.",
          "In June you need a procedure with an allowed amount of $5,000. You first pay $1,570 to finish the deductible. The remaining $3,430 is shared at 20 percent, so you pay $686 and the plan pays $2,744. Your total for the year is $2,286 before the out-of-pocket maximum is considered. If that maximum is $4,000, the plan will cover everything after you reach it.",
        ],
      },
      {
        heading: "Checklist before you book care",
        paragraphs: [
          "Ask the provider whether the service is in network. Ask for the allowed amount or an estimate. Check whether your copay applies to the visit or only to the office, because a lab or imaging center may bill separately. Keep a running total of what you have paid against the deductible, since many plans show it in the member portal.",
          "Common mistakes include assuming a copay means you are finished paying for that visit, and forgetting that out-of-network providers can bill at a higher allowed amount. If a bill looks wrong, compare it with your Explanation of Benefits before you pay.",
        ],
      },
      {
        heading: "Another example: a year with several services",
        paragraphs: [
          "Consider a family plan with a $3,000 deductible, 25 percent coinsurance after the deductible, a $25 specialist copay, and a $6,000 out-of-pocket maximum. In January, a child sees the pediatrician for a $25 copay. In February, an adult sees a specialist for a $25 copay and has an MRI allowed at $900. The MRI goes toward the deductible, so the family pays $900 for it. By April, the family has paid $950 in total toward the deductible, with $2,050 remaining.",
          "In July, an emergency room visit is allowed at $2,400. The family pays the remaining $2,050 of the deductible, then 25 percent of the rest, which is $87.50. The emergency room total for them is $2,137.50. Their yearly total is now about $3,087.50, which is still under the $6,000 maximum. The plan's out-of-pocket maximum is the best measure of the worst year you could face, not the deductible alone.",
        ],
      },
      {
        heading: "Questions to ask before a planned procedure",
        paragraphs: [
          "Before scheduling, ask the provider for the expected allowed amount, whether anesthesia or pathology is billed separately, and whether a facility fee applies. Ask your insurer whether prior approval is required. Written answers protect you if the bill later differs from the estimate.",
        ],
      },
    ],
    faq: [
      {
        q: "What if I switch plans in the middle of the year?",
        a: "Your deductible and out-of-pocket totals usually reset with the new plan. Ask the new insurer whether it will credit amounts you already paid this year, since not every plan does.",
      },
      {
        q: "Is a copay counted toward my deductible?",
        a: "It depends on the plan. Many plans do not count copays toward the deductible, but they often count toward the out-of-pocket maximum. Check your summary of benefits.",
      },
      {
        q: "Which should I look at first: deductible or out-of-pocket maximum?",
        a: "Look at the out-of-pocket maximum first. It is the most you can pay for covered in-network care in a year, so it sets your worst case.",
      },
    ],
  },
  {
    id: "prescription-drug-tiers-formulary",
    title: "Prescription drug tiers and formularies, explained",
    summary: "How a plan's drug list sorts medicines into tiers, why the same pill can cost different amounts, and how to lower your bill legally.",
    category: "health",
    minutes: 8,
    updated: "2025-07-20",
    sections: [
      {
        heading: "What a formulary is",
        paragraphs: [
          "A formulary is the list of prescription drugs a health plan covers. Each drug is placed in a tier. Lower tiers usually hold generic medicines and cost the least. Higher tiers hold brand-name or specialty drugs and usually cost more. Some plans have four or five tiers, and some use a flat copay per tier while others use coinsurance.",
          "A drug can be covered but still need approval first. Common rules include prior authorization, step therapy (you must try a cheaper drug first), and quantity limits. These rules are listed in the formulary, and they can change from year to year.",
        ],
      },
      {
        heading: "Why the price varies",
        paragraphs: [
          "Imagine two drugs that treat the same condition. A generic in tier 1 costs a $10 copay for a 30-day supply. A brand-name drug in tier 3 costs a $50 copay for the same supply. Over a year, that difference is $480. If your doctor prescribes the brand-name drug, ask whether a therapeutic alternative is on the formulary, since the choice is often clinical and should be made together with your doctor.",
          "Pharmacies may also show different prices. Some plans require mail-order for maintenance medicines and offer a 90-day supply at a lower per-month cost. Compare the cash price at a few pharmacies too, because for some generics paying cash can be cheaper than your copay, and that amount may or may not count toward your deductible.",
        ],
      },
      {
        heading: "How to check before you fill",
        paragraphs: [
          "Look up each medicine in the plan's formulary tool, which is usually on the insurer's website or app. Confirm the tier, whether approval is needed, and the pharmacy network. If a drug is not covered, ask your doctor about a covered alternative or ask the plan for an exception. Exception requests usually require a short statement from your doctor.",
          "Set a reminder to check the formulary at the start of each plan year, since drugs are often moved between tiers or removed.",
        ],
      },
      {
        heading: "A worked example of an appeal",
        paragraphs: [
          "Suppose your doctor prescribes a brand-name medicine that is tier 3 with a $50 copay, but the plan requires a prior authorization. The request is denied because the plan says you must first try two lower-cost generics. Your doctor documents that you tried one generic last year and it caused side effects. The doctor submits that record with the appeal, and the plan approves the medicine at the tier 3 copay within the review window.",
          "The key is the record. Plans decide based on the information in front of them, so a short letter from your doctor with dates, doses, and results is more useful than a general request. Ask your doctor's office to keep the chart notes that show why an alternative was not suitable.",
        ],
      },
      {
        heading: "Ways to lower what you pay for medicine",
        paragraphs: [
          "Ask whether your doctor can prescribe a 90-day supply, which often lowers the per-month copay. Ask about manufacturer savings cards for brand-name drugs with commercial insurance, which may not be allowed under some government plans. Check whether a generic at a discount pharmacy is cheaper than your copay, and if it is, ask whether that purchase can count toward your deductible under your plan's rules.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a prior authorization?",
        a: "It is a request your doctor submits to the insurer before the plan will pay for a drug. The insurer checks whether the drug meets its criteria. Ask your doctor's office to start the request early.",
      },
      {
        q: "Can I ask for a drug that is not on the formulary?",
        a: "Yes. You or your doctor can request an exception. Plans must explain their decision, and you can appeal a denial.",
      },
    ],
  },
  {
    id: "uninsured-underinsured-motorist",
    title: "Uninsured and underinsured motorist coverage",
    summary: "What happens when the other driver has no insurance or not enough of it, and why this optional coverage matters more than many people think.",
    category: "auto",
    minutes: 8,
    updated: "2025-07-27",
    sections: [
      {
        heading: "What the coverage does",
        paragraphs: [
          "Uninsured motorist coverage pays for your injuries and, in some states, your property damage when the at-fault driver has no insurance. Underinsured motorist coverage applies when the at-fault driver has insurance, but their limits are too low to pay for your losses. Many states require one or both to be offered, and some require them to be included unless you reject them in writing.",
          "This coverage protects you, not the vehicle. In most states it pays for medical bills, lost wages, and pain and suffering, subject to your policy limits. Read your state's rules and your declarations page to see what applies.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Suppose another driver hits you and causes $60,000 in medical bills and lost income. Their policy has a $25,000 bodily injury limit, so they pay $25,000. If you carry underinsured motorist coverage with a $100,000 limit, your policy can pay the remaining $35,000, subject to its terms and any offset rules. Without that coverage, you would have to pursue the other driver personally for the rest.",
          "Limits matter in both directions. Your underinsured limit is usually set to match your own bodily injury limits, and it costs far less per year than raising your liability limits. Ask your agent to quote a few options, since the premium difference can be small.",
        ],
      },
      {
        heading: "What to check and do after a crash",
        paragraphs: [
          "Report the accident to police and your insurer. Get the other driver's name, insurance details, license plate, and a photo of their vehicle if you can. If the other driver is uninsured, the police report helps your claim. Seek medical care even if you feel fine, since some injuries appear days later.",
          "Check whether your policy requires you to use your own medical coverage first, and whether you must notify the insurer before settling with the other driver. Settling without your insurer's consent can cost you the underinsured benefit.",
        ],
      },
      {
        heading: "Stacking and offsets: how the math can change",
        paragraphs: [
          "Some states allow stacking, which means you can add the underinsured limits of several vehicles on one policy. Other states allow only one limit per accident. Some policies also reduce the underinsured payment by any amount the at-fault driver's insurer already paid. This is called an offset. Two drivers with the same crash can end up with very different recoveries, so read the stacking and offset language in your own policy.",
        ],
      },
      {
        heading: "Checklist for choosing limits",
        paragraphs: [
          "Match your underinsured limit to your bodily injury liability limit if your state allows it. Consider your household income, savings, and whether you own a home, since those are the assets a judgment could reach. Ask whether the policy also covers passengers and family members who are not named on it. Review the limits whenever you buy a new car or change your household.",
        ],
      },
    ],
    faq: [
      {
        q: "Does uninsured motorist coverage pay for my car?",
        a: "Usually not. It mainly covers your injuries. Some states also cover property damage. Collision coverage is the part that pays for your own car.",
      },
      {
        q: "Is this coverage worth the cost?",
        a: "For many drivers the premium is modest compared with the protection it gives in a serious crash, especially where uninsured drivers are common. Compare quotes in your state.",
      },
    ],
  },
  {
    id: "how-auto-premiums-are-set",
    title: "How auto insurance premiums are set",
    summary: "The main factors insurers use to price car coverage, which ones you can change, and a practical way to lower your premium without cutting protection.",
    category: "auto",
    minutes: 8,
    updated: "2025-08-03",
    sections: [
      {
        heading: "The main pricing factors",
        paragraphs: [
          "Insurers price auto policies using statistics about risk. Common factors include where you live, your driving record, how often you drive and how far, the make and model of the car, the cost of repairs for that model, and your coverage choices. In many states your credit-based insurance score is also used, where the law allows it.",
          "Some factors are fixed, such as your age and the local claim rates in your ZIP code. Others you can influence, including your claims history, your deductible, and whether you bundle policies. Understanding this split helps you focus on the factors you control.",
        ],
      },
      {
        heading: "How a deductible changes the price",
        paragraphs: [
          "Raising your collision deductible from $250 to $1,000 often lowers the premium for that coverage. Suppose the change saves $200 a year. If you go a full year without a claim, you keep the saving. If you have a $3,000 repair, you pay $1,000 instead of $250, which is $750 more. The break-even point is roughly four years of savings in this example, so choose a deductible you could pay on short notice.",
          "Discounts can also reduce the bill. Common ones include multi-policy, safe driver, good student, low-mileage, and paid-in-full discounts. Ask for each one by name, since some are not applied automatically.",
        ],
      },
      {
        heading: "A simple shopping routine",
        paragraphs: [
          "Once a year, gather your current declarations page and get quotes from at least three insurers with the same limits and deductibles. Comparing identical coverage is the only fair comparison. Check the financial strength rating and claims satisfaction of each insurer, and confirm the quote includes all drivers and vehicles in your household.",
          "Do not drop coverage just to save money without checking your state's minimum requirements and your lender's rules if you have a loan on the car.",
        ],
      },
      {
        heading: "A second example: a move and a new car",
        paragraphs: [
          "Suppose you move from a suburb to a city center and buy a newer, safer SUV. Your premium could rise because of the new ZIP code's claim rates, even though your driving has not changed. At the same time, the newer car may qualify for anti-theft and safety discounts. Get a full quote for the new address and vehicle before you move, and compare it with the quote for keeping the old car, if you are still deciding.",
          "Tell your insurer about changes in your address, vehicles, and drivers as soon as they happen. An outdated rating can lead to a claim being disputed or a premium correction later, which is more stressful than a small increase now.",
        ],
      },
      {
        heading: "Mistakes that quietly raise the price",
        paragraphs: [
          "Common mistakes include leaving a teen or a former household member off the policy, reporting a lower annual mileage than you actually drive, and letting a lapse in coverage happen. A lapse can raise the premium for years, since many insurers treat it as a higher-risk signal. If you must cancel, switch to the new policy before the old one ends.",
        ],
      },
    ],
    faq: [
      {
        q: "Will a single speeding ticket raise my premium?",
        a: "It can, depending on your insurer and state. Some insurers offer accident forgiveness or a first-ticket rule. Ask before you assume the increase is permanent.",
      },
      {
        q: "Does changing my car raise the premium?",
        a: "It can, because repair costs, safety features, and theft rates vary by model. Get a quote for the new car before you buy it.",
      },
    ],
  },
  {
    id: "actual-cash-value-vs-replacement-cost",
    title: "Actual cash value vs. replacement cost for your home",
    summary: "Why two homeowners with the same damage can receive very different payouts, and how to choose the valuation method that fits your budget.",
    category: "home",
    minutes: 9,
    updated: "2025-08-10",
    sections: [
      {
        heading: "The two ways insurers pay",
        paragraphs: [
          "Actual cash value, often called ACV, pays the replacement cost of an item minus depreciation for age and wear. Replacement cost pays the amount needed to buy a new item of similar kind and quality, without subtracting depreciation. Many policies start with ACV for personal belongings and offer replacement cost as an upgrade, while dwelling coverage is often written on a replacement cost basis.",
          "The difference matters most after a large loss. Under ACV, the payout reflects what your items were worth before the loss, not what they cost to replace.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Imagine a fire destroys a sofa that cost $1,800 new and is now 6 years old. Depreciation over that age might be estimated at $1,000, leaving an ACV payout of $800. Under replacement cost, the insurer would pay the cost of a similar new sofa, around $1,800, though many policies pay the ACV first and release the rest after you buy a replacement and send the receipt.",
          "For the whole house, the same logic applies. If rebuilding costs $350,000 and the policy pays ACV on the structure, the payout after depreciation could be far lower, leaving a large gap you must cover yourself.",
        ],
      },
      {
        heading: "How to choose and what to ask",
        paragraphs: [
          "Ask your agent which method applies to dwelling, personal property, and other structures on your policy. Ask whether the replacement cost payment is paid in full after you rebuild, or in stages, and how long you have to complete the repair. Confirm the dwelling limit reflects current rebuilding costs, not the purchase price or market value.",
          "Replacement cost coverage usually costs a little more each year, and it is generally worth it for a home you would struggle to rebuild from savings.",
        ],
      },
      {
        heading: "Under-insurance: the costly gap",
        paragraphs: [
          "Underinsurance happens when the dwelling limit is too low to rebuild. Suppose your home would cost $420,000 to rebuild after a total loss, but your dwelling limit is $280,000. A $100,000 fire loss in the kitchen and living area is within the limit, so it is usually paid in full on a replacement cost basis unless a penalty clause applies. In a total loss, the same $280,000 limit would leave a $140,000 gap. Many policies include an insurance-to-value clause or a coinsurance penalty that reduces payments when limits are too low.",
          "Rebuilding cost is not the same as market price. Construction costs, materials, and local labor rates change, so ask your agent to review the dwelling limit every year or after major renovations. An extended replacement cost endorsement can add a percentage above the limit, which helps after a large event.",
        ],
      },
      {
        heading: "What a fair settlement includes",
        paragraphs: [
          "A complete settlement can include more than the damaged room. Look for coverage for debris removal, code upgrades that the local building code requires, temporary housing if the home is not livable, and the cost to match materials so the repair looks reasonable. If one of these is missing from the estimate, ask the adjuster to explain why in writing.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the dwelling limit the same as my home's value?",
        a: "No. The dwelling limit should cover the cost to rebuild the structure. Market value includes land and location, and the land is not insured against damage.",
      },
      {
        q: "What is a holdback?",
        a: "Some insurers pay the actual cash value first and hold back the depreciation until you finish the repair or replacement. Keep receipts and follow the deadlines in your policy.",
      },
    ],
  },
  {
    id: "homeowners-personal-property-inventory",
    title: "Personal property inventory: how to list your belongings",
    summary: "A simple room-by-room method to record what you own, so a claim after a fire, theft, or storm is faster and pays what it should.",
    category: "home",
    minutes: 7,
    updated: "2025-08-10",
    sections: [
      {
        heading: "Why an inventory matters",
        paragraphs: [
          "After a loss, most people cannot remember everything they owned. An inventory is a list of your belongings with enough detail to prove they existed and what they were worth. Insurers use it to settle claims faster, and it protects you from underpaying because items were forgotten.",
          "The list does not need to be perfect. Start with the rooms where valuable items are kept, then add the rest over a few weekends.",
        ],
      },
      {
        heading: "How to build it, room by room",
        paragraphs: [
          "Walk through each room and record the item, brand, model if known, approximate age, purchase price, and current replacement cost. Group similar items, such as a kitchen set or a row of books, into one line. Photograph or film each room with the drawers and cabinets open. Video is useful because it captures many items at once and shows the condition of the room.",
          "Keep receipts, warranties, and appraisals for high-value items like jewelry, art, musical instruments, and electronics. Many policies have sublimits, often $1,000 to $2,500, for things like cash, collectibles, or jewelry. A separate scheduled item endorsement may be needed to cover higher amounts in full.",
        ],
      },
      {
        heading: "Where to store it safely",
        paragraphs: [
          "Store a copy somewhere other than your home, such as cloud storage or with a trusted relative. If the inventory is only on the computer that burns in a fire, it does not help. Review the list once a year and after major purchases or moves, and remove items you no longer own.",
          "Keep the inventory private. Share it only with your insurer or agent when you need to make a claim.",
        ],
      },
      {
        heading: "A sample room entry",
        paragraphs: [
          "Here is how one entry might look in a simple spreadsheet or notebook: Living room, sofa, three-seat fabric, bought 2019 for $1,200, est. replacement $1,500, photo file IMG_2041, receipt in folder 'Home 2019.' Entries like this are enough for most claims. For a ring or a camera, add the serial number and the appraisal date as well.",
        ],
      },
      {
        heading: "Items that need extra coverage",
        paragraphs: [
          "Standard homeowners policies often limit payouts for jewelry, silver, firearms, collectibles, and business property kept at home. A scheduled personal property endorsement lists these items separately with their appraised values. Scheduling is usually inexpensive compared with the gap it closes, and it can be updated when values change.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need receipts for everything?",
        a: "No. Receipts help for expensive items, but photos, descriptions, and estimated prices are still useful. Insurers may accept reasonable estimates for lower-value items.",
      },
      {
        q: "Does my renters policy need an inventory too?",
        a: "Yes. Renters have the same claim problems as homeowners, and an inventory helps there as well.",
      },
    ],
  },
  {
    id: "life-insurance-beneficiaries",
    title: "Life insurance beneficiaries: how to name them and avoid mistakes",
    summary: "Who can be named, what happens when a beneficiary dies first, and the common errors that delay or redirect a life insurance payout.",
    category: "life",
    minutes: 7,
    updated: "2025-08-17",
    sections: [
      {
        heading: "Primary and contingent beneficiaries",
        paragraphs: [
          "A beneficiary is the person or entity who receives the death benefit. A primary beneficiary is first in line. A contingent beneficiary receives the benefit only if the primary beneficiary has died before the insured person or cannot accept it. Naming a contingent beneficiary prevents the payout from going through your estate, where it may face probate delays.",
          "You can usually name several beneficiaries and set a percentage for each, such as 50 percent to a spouse and 25 percent to each of two children. The percentages should add up to 100 percent.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistake is never updating the form. A divorce, a new child, or the death of a named person can make the old designation wrong. Another is naming a minor child directly. Most insurers cannot pay a minor, so a court may have to appoint a guardian, which takes time. A trust or custodian arrangement is usually a better choice for children.",
          "Vague wording causes problems too. Write full legal names and dates of birth, such as 'my spouse, Maria Lopez, born 4 March 1980', rather than 'my wife.' Avoid naming 'my children' without listing them, since it may be unclear who is included.",
        ],
      },
      {
        heading: "How to check and update",
        paragraphs: [
          "Ask your insurer for a copy of the beneficiary designation on file, and check it against your current family situation. Changes are usually made through a form from the insurer, not in your will. A will generally does not override a beneficiary designation on a life policy.",
          "Keep a copy of the policy and the beneficiary form in a place your family can find, and tell them who the insurer is.",
        ],
      },
      {
        heading: "Scenario: a beneficiary dies before the insured",
        paragraphs: [
          "Suppose a man names his wife as primary beneficiary and his two adult children as contingent beneficiaries, split equally. If his wife dies first, the children receive the benefit in equal shares. Without any contingent beneficiary, the payout would go to his estate, which may need to go through probate before anyone receives the money. Reviewing this structure after any death or divorce prevents that outcome.",
        ],
      },
      {
        heading: "Questions to ask your insurer",
        paragraphs: [
          "Ask how the insurer handles a claim when a beneficiary cannot be located, whether it requires a certified death certificate, and how long a claim typically takes. Ask whether the policy has a grace period or a contestability period that could affect a claim in the first two years. Keep a note of the answers with the policy copy.",
        ],
      },
    ],
    faq: [
      {
        q: "Does a beneficiary pay tax on the death benefit?",
        a: "Generally, life insurance death benefits paid as a lump sum are not subject to federal income tax in the United States, though rules vary by country. Interest earned on delayed payouts may be taxable.",
      },
      {
        q: "Can I change my beneficiary without the old one's consent?",
        a: "Usually yes, unless the designation is irrevocable or a court order applies. Check your policy terms and your divorce or separation documents if they are relevant.",
      },
    ],
  },
  {
    id: "travel-insurance-cancel-for-any-reason",
    title: "Travel insurance: what 'cancel for any reason' really means",
    summary: "How the optional cancel-for-any-reason upgrade works, what it reimburses, and the conditions that catch travelers off guard.",
    category: "travel",
    minutes: 7,
    updated: "2025-08-24",
    sections: [
      {
        heading: "What the upgrade is",
        paragraphs: [
          "Standard trip cancellation covers only listed reasons, such as illness, injury, a death in the family, or a severe weather event. Cancel for any reason, often called CFAR, is an optional add-on that lets you cancel for a reason not on the list and still receive part of your prepaid, non-refundable costs.",
          "CFAR is not a full refund. Most policies pay around 50 to 75 percent of the covered trip cost, and you usually must cancel a set number of days before departure, often at least two or three days, and within a limited window after you purchased the policy.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Suppose you prepaid $4,000 for flights and a hotel. Two weeks before departure you decide not to go for personal reasons. A standard policy would not pay, because that reason is not covered. With a CFAR add-on that reimburses 60 percent, the policy would pay $2,400, and you would lose $1,600.",
          "The add-on usually costs roughly 40 to 50 percent of the base trip insurance premium, so the decision depends on how likely you are to change your plans and how much is at stake.",
        ],
      },
      {
        heading: "Conditions to check before you buy",
        paragraphs: [
          "Buy the policy soon after your first trip deposit, since many insurers require purchase within 14 to 21 days of that payment for the upgrade to be available. Read the cancellation notice rules, the reimbursement percentage, and whether pre-existing condition exclusions apply. Note that CFAR typically does not cover airline fare changes, visa problems, or job loss without other terms.",
          "Keep records of what you paid and the cancellation notice you sent. Claims are often denied for missing documents or late notice.",
        ],
      },
      {
        heading: "Scenario: a trip you still take",
        paragraphs: [
          "Suppose you have a $3,000 family trip and buy CFAR at 50 percent reimbursement. Your child then gets sick and you cancel 10 days before departure. Because the illness is a covered reason, the base policy may reimburse covered costs under its normal terms, so you would not need CFAR for that trip. The add-on matters only for reasons the base policy does not list, which is why reading the covered reasons matters as much as the upgrade.",
        ],
      },
      {
        heading: "Before you rely on it",
        paragraphs: [
          "Check the reimbursement percentage, the deadline to cancel, the list of trip costs that count, and whether the policy covers both prepaid airfare and lodging. Save the cancellation notice, the booking confirmations, and the receipt for the policy. Many insurers ask for these within a short time after a claim is filed.",
        ],
      },
    ],
    faq: [
      {
        q: "Is CFAR the same as a refund?",
        a: "No. It reimburses a percentage of covered costs, and only for trips that meet the policy's conditions.",
      },
      {
        q: "Do credit card travel protections replace this?",
        a: "Sometimes they cover part of a trip, but they often have lower limits and different rules. Read the benefit guide for your card before you rely on it.",
      },
    ],
  },
  {
    id: "subrogation-when-insurer-recovers-costs",
    title: "Subrogation: when your insurer goes after the other party",
    summary: "What subrogation means after a car or home claim, why it can affect your deductible, and what you should do to protect your money.",
    category: "claims",
    minutes: 7,
    updated: "2025-09-01",
    sections: [
      {
        heading: "What subrogation is",
        paragraphs: [
          "Subrogation is the process where your insurer pays your claim, then seeks reimbursement from the person or company responsible for the loss, or from that party's insurer. The insurer steps into your rights to recover what it paid. It is a normal part of many auto and property claims.",
          "For you, subrogation usually means the claim is handled once. You do not have to chase the other insurer yourself, but you still have obligations to cooperate, such as giving statements and keeping the repair records.",
        ],
      },
      {
        heading: "How it can affect your deductible",
        paragraphs: [
          "If your insurer recovers money from the at-fault party, it may refund your deductible. Suppose your collision claim pays $6,000 with a $500 deductible. If the insurer later recovers $6,000 from the other driver's insurer, your $500 deductible may be returned to you, depending on your policy and state rules. If recovery is partial, the refund may also be partial.",
          "Recovery can take months, so ask your insurer whether they are pursuing it and when you should expect any refund.",
        ],
      },
      {
        heading: "What to do to protect your recovery",
        paragraphs: [
          "Do not sign a release or settle directly with the other party without checking with your insurer, because doing so can block the insurer's recovery and may affect your coverage. If you receive a letter from the other insurer, forward it to your claims adjuster. Keep your photos, repair estimates, and the police report together.",
          "If you were partly at fault, the recovery may be reduced under your state's comparative fault rules. Ask your adjuster how it applies to your case.",
        ],
      },
      {
        heading: "Scenario: a partly at-fault accident",
        paragraphs: [
          "Suppose two drivers share blame for a $10,000 crash, with you at 30 percent fault and the other driver at 70 percent. Under a comparative fault state's rules, your own claim may be reduced by your share, and your insurer may recover 70 percent of what it paid from the other side. Your deductible refund then depends on how much is recovered and on your policy language, so ask for the breakdown in writing.",
        ],
      },
      {
        heading: "Records that help a recovery",
        paragraphs: [
          "Keep the police report number, your photos with timestamps, repair invoices, rental car receipts, and any medical bills for injuries you suffered. Note the names of everyone you spoke to at the other insurer and the date of each call. A clear timeline makes it easier for your insurer to recover what it paid and to answer questions quickly.",
        ],
      },
    ],
    faq: [
      {
        q: "Will my premium go up if my insurer recovers money?",
        a: "Insurers may consider claims in pricing, but a claim where you were not at fault is often treated differently. Ask your agent how your state handles it.",
      },
      {
        q: "Can I refuse subrogation?",
        a: "You cannot stop your insurer from pursuing its rights, but you can ask questions and keep your own records. Speak with your adjuster before you sign anything.",
      },
    ],
  },
  {
    id: "disputing-a-claim-settlement-appraisal",
    title: "Disagree with your claim amount? Appraisal and other options",
    summary: "What to do when the insurer's damage estimate is lower than yours, how a formal appraisal works, and when to get professional help.",
    category: "claims",
    minutes: 8,
    updated: "2025-09-01",
    sections: [
      {
        heading: "Start with the estimate",
        paragraphs: [
          "Most disagreements come from the estimate, not from a denial. Ask the adjuster for a copy of the itemized estimate, then compare it line by line with your own repair quote or contractor's bid. Common gaps include labor rates, parts that should be new instead of used, missing items such as paint blending or debris removal, and mismatched square footage.",
          "Write down each difference and attach your evidence, such as photos, invoices, or a second estimate. A short, specific list is more persuasive than a general complaint.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Suppose your roof repair is estimated at $8,000, but your contractor's bid is $11,000. The difference includes $1,800 for the number of shingle squares, which the adjuster measured incorrectly, and $1,200 for code-required ventilation that was not included. You send the adjuster your bid, the roof measurement report, and the local code reference. The insurer reviews the items, agrees to $1,800 of the difference, and reviews the code item further. Working through each line often narrows the gap faster than a dispute over the total.",
        ],
      },
      {
        heading: "Formal options if you still disagree",
        paragraphs: [
          "Many property policies include an appraisal clause. Each side hires an independent appraiser, and the two appraisers choose an umpire if they cannot agree. A decision signed by two of the three generally sets the amount of loss, though the policy may still decide coverage questions separately. Appraisal can cost money, so compare the expected gain with the fee.",
          "You can also request a written explanation of the decision, ask your state insurance department for consumer help, or consult a licensed public adjuster or attorney for a large loss. Keep to the deadlines in your policy, since most require a formal dispute within a set period after the settlement.",
        ],
      },
      {
        heading: "A checklist for your dispute letter",
        paragraphs: [
          "Put your dispute in writing and include your claim number, the date of loss, and the amount you believe is owed. List each disputed item with the amount, the reason, and the evidence attached. End with a clear request, such as a re-inspection, a revised estimate, or a written explanation of the adjuster's decision. Send it by a method that gives you a delivery record, and keep a copy.",
        ],
      },
      {
        heading: "When to get professional help",
        paragraphs: [
          "Consider a licensed public adjuster or an attorney if the loss is large, the insurer has missed deadlines, or the dispute involves coverage rather than just the amount. Public adjusters usually work for a percentage of the final payment, so ask about fees before signing an agreement. Your state insurance department can explain your rights at no cost.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I ask for a second inspection?",
        a: "Yes. Request a re-inspection in writing and provide any new information. Ask the adjuster to note the date and the reasons for the new inspection.",
      },
      {
        q: "Should I cash the check if I disagree?",
        a: "Read the check and any accompanying letter first. Some payments are described as final settlement. If you are not sure, ask in writing before you deposit it.",
      },
    ],
  },
];
