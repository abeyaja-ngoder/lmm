// Additional lessons. Kept in their own module so guides.js does not grow further.
// Same shape as the entries in guides.js: id, title, summary, category, minutes, updated, sections, faq.

export const EXTRA_LESSONS = [
  {
    id: "dental-insurance-annual-maximums",
    title: "Dental insurance: annual maximums and waiting periods",
    summary: "How dental plans split costs, why the yearly maximum matters, and what waiting periods mean for treatment you need soon.",
    category: "health",
    minutes: 9,
    updated: "2025-06-15",
    sections: [
      {
        heading: "What dental insurance usually covers",
        paragraphs: [
          "Most dental plans sort care into three groups. Preventive care, such as cleanings, check-ups, and routine X-rays, is often covered at 100 percent. Basic care, such as fillings and simple extractions, is often covered at around 70 to 80 percent. Major care, such as crowns, root canals, bridges, and dentures, is often covered at around 50 percent.",
          "These percentages are typical, not guaranteed. Your plan document or the dentist's pre-treatment estimate shows the exact split for your plan. Read the group names carefully, because a procedure can be billed under a different group than you expect.",
        ],
      },
      {
        heading: "How the annual maximum works",
        paragraphs: [
          "Most plans cap what the insurer will pay in a calendar or plan year, often between $1,000 and $2,000. Once the cap is reached, you pay 100 percent of the remaining bills until the year resets. Some plans also have a lifetime maximum for orthodontics, which is a separate limit.",
          "Here is an example with a $1,500 annual maximum. A filling costs $300 and is basic care at 80 percent, so the plan pays $240 and you pay $60. A crown costs $1,200 and is major care at 50 percent, so the plan pays $600 and you pay $600. A root canal costs $1,000 and is major care at 50 percent, so the plan pays $500 and you pay $500. The plan has paid $1,340 so far, leaving $160 of the maximum. If you then need another crown costing $1,200, the plan pays only $160 and you pay $1,040. The procedure cost is the same, but the plan's remaining room changed what you owe.",
          "The lesson is timing. If you know you need several major procedures, ask your dentist which ones can be scheduled across two plan years, or whether a treatment plan can be split. Some dentists will do that when it is clinically safe.",
        ],
      },
      {
        heading: "Waiting periods and when coverage starts",
        paragraphs: [
          "Many plans have waiting periods before they pay for certain care. A common pattern is no waiting for preventive care, about six months for basic care, and about twelve months for major care. Some plans waive waiting periods if you had continuous coverage from a previous plan, so keep proof of prior coverage.",
          "If you are changing jobs or starting a plan during the year, check the waiting periods before you book expensive work. A crown scheduled in month two of a plan with a twelve-month major waiting period will be paid by you, not the plan.",
        ],
      },
      {
        heading: "In-network, out-of-network, and what the dentist charges",
        paragraphs: [
          "In-network dentists agree to a fee schedule with the plan. The plan pays based on that agreed amount, and the dentist usually cannot bill you for more than the difference between their fee and the plan's allowed amount, depending on your plan's rules. Out-of-network dentists may charge more than the plan allows, and you may owe the gap.",
          "Ask for a written pre-treatment estimate before any major work. It shows the dentist's fee, the plan's allowed amount, the expected insurer payment, and your share. If the numbers do not match what you expected, call the insurer before treatment begins.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistake is assuming preventive care rules apply to everything. Cleanings are often fully covered, but fillings, crowns, and implants usually are not. The second mistake is ignoring the annual maximum until the year is almost over, when a single visit can exhaust the remaining room.",
          "Another mistake is skipping the pre-treatment estimate for a crown or implant and then discovering the plan excludes implants entirely. Implants are excluded by many plans, so check that line in your document before you commit.",
        ],
      },
      {
        heading: "Checklist before you book major dental work",
        paragraphs: [
          "Confirm the plan year reset date and how much of the annual maximum you have already used. Check the waiting period for the type of care you need. Ask whether the dentist is in network. Request a written pre-treatment estimate. Ask whether any part of the treatment can be split across plan years, if the clinical team agrees.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it worth buying dental insurance if I rarely go to the dentist?",
        a: "It depends on the premium and your likely costs. If the yearly premium is higher than what you would expect to pay out of pocket for cleanings and small repairs, a plan may not help. Dental insurance is most useful when you need major work, because that is where the largest bills appear.",
      },
      {
        q: "Does the annual maximum reset every year?",
        a: "Most plans reset on a fixed date, often January 1 or the date your coverage started. Check your plan document, because some plans use a different plan year.",
      },
      {
        q: "What is a pre-treatment estimate?",
        a: "It is a document from your dentist that lists the planned procedures, their codes, the fee, and the amount the insurer expects to pay. It is not a guarantee, but it shows you the expected split before work starts.",
      },
      {
        q: "Are cleanings counted toward the annual maximum?",
        a: "It varies. Some plans count preventive payments toward the maximum and others do not. Your plan document will say which applies.",
      },
      {
        q: "What should I do if the insurer denies a dental claim?",
        a: "Ask for the reason in writing, check whether a waiting period or exclusion applies, and ask your dentist to send supporting notes if the denial may be a coding issue. You can usually file an appeal within a set deadline printed on the denial letter.",
      },
    ],
  },
  {
    id: "long-term-disability-basics",
    title: "Long-term disability insurance: protecting your paycheck",
    summary: "How disability insurance replaces part of your income, what the waiting period means, and how definitions of disability change the payout.",
    category: "life",
    minutes: 9,
    updated: "2025-06-15",
    sections: [
      {
        heading: "What disability insurance does",
        paragraphs: [
          "Disability insurance pays a portion of your income if an illness or injury stops you from working for a long time. Life insurance protects your family if you die. Disability insurance protects your paycheck while you are alive but unable to work. Many people overlook it, even though a long illness is more likely than many other financial risks for working-age adults.",
          "Most long-term disability policies replace somewhere around 50 to 70 percent of your gross monthly income. The exact percentage, the maximum monthly benefit, and the length of payments depend on the policy.",
        ],
      },
      {
        heading: "The elimination period",
        paragraphs: [
          "The elimination period is the waiting time between the start of your disability and the first benefit payment. Common choices are 30, 60, 90, or 180 days. A longer elimination period usually lowers the premium, but you must cover more months from savings or sick leave.",
          "Here is an example. Your gross income is $6,000 per month and the policy replaces 60 percent, so the benefit is $3,600 per month. You become disabled on January 1 and the elimination period is 90 days. Benefits begin around April 1. If you are unable to work for 18 months in total, the policy pays for the 15 months after the waiting period: 15 times $3,600 equals $54,000. The first three months are your responsibility unless you have sick pay or savings to bridge them.",
        ],
      },
      {
        heading: "How the policy defines disability",
        paragraphs: [
          "The definition matters more than most people realize. An own-occupation definition pays if you cannot perform the core duties of your specific job. An any-occupation definition pays only if you cannot work in any job that suits your education and experience. Own-occupation coverage usually costs more, but it is far more protective for specialized professionals such as surgeons, pilots, or engineers.",
          "Many policies use own-occupation for an initial period, often two years, and then switch to any-occupation. Read that switch carefully, because it can change the payout even though your health has not changed.",
        ],
      },
      {
        heading: "Short-term versus long-term coverage",
        paragraphs: [
          "Short-term disability usually pays for a few weeks to a few months and may come through your employer. Long-term disability covers longer periods, often until retirement age or for a set number of years. Some employers provide both, and some provide only a basic group policy with a low benefit cap.",
          "If your employer policy is the only coverage you have, check the monthly maximum. Higher earners often find that the group cap leaves a large gap. An individual policy can fill that gap, but it is usually underwritten, which means your health and occupation are reviewed.",
        ],
      },
      {
        heading: "Taxes and premiums",
        paragraphs: [
          "In many countries, including the United States, the tax treatment of disability benefits depends on who paid the premium. If you paid with after-tax dollars, benefits are generally received tax-free. If your employer paid the premium or you paid with pre-tax dollars, benefits are usually taxable. Confirm the rule for your situation with a tax professional, because the details vary.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistake is assuming a group policy will be enough without reading its maximum benefit and definition. The second mistake is choosing a very short elimination period without a savings plan, which can raise the premium significantly. The third is letting the policy lapse when changing jobs, which can leave you without coverage at the moment you need it.",
        ],
      },
      {
        heading: "Checklist",
        paragraphs: [
          "Find out whether your employer provides short-term or long-term disability. Check the monthly benefit, the maximum benefit, and the percentage of income replaced. Read the definition of disability and any switch from own-occupation to any-occupation. Compare elimination periods against your savings and sick leave. Ask whether benefits are taxable based on who pays the premium.",
        ],
      },
    ],
    faq: [
      {
        q: "Is disability insurance worth it if I have savings?",
        a: "Savings can cover short gaps, but a multi-year illness can drain them quickly. Disability insurance is designed for the long period, not the first few weeks.",
      },
      {
        q: "What does own-occupation mean?",
        a: "It means the policy pays if you cannot do the material duties of your own job, even if you could work in a different field. Definitions vary, so read the exact wording in your policy.",
      },
      {
        q: "Can I buy disability insurance if I am self-employed?",
        a: "Yes. Individual policies are available for self-employed workers, though underwriting is usually stricter and premiums depend on your occupation and income history.",
      },
      {
        q: "Does a pre-existing condition affect the policy?",
        a: "It can. Individual policies often exclude or limit coverage for conditions you had before the policy started. Disclose your health history honestly during underwriting.",
      },
      {
        q: "What happens if I change jobs?",
        a: "Group coverage often ends when employment ends. Ask whether you can convert the group policy to an individual one, and compare the cost and terms before the deadline passes.",
      },
    ],
  },
  {
    id: "rental-car-coverage-decisions",
    title: "Rental car coverage: do you really need the counter add-on?",
    summary: "What the damage waiver and liability add-ons at the rental counter cover, and how to check your existing auto and card coverage before you pay for them.",
    category: "travel",
    minutes: 8,
    updated: "2025-06-15",
    sections: [
      {
        heading: "What the rental counter is selling",
        paragraphs: [
          "Rental companies usually offer several add-ons. A collision damage waiver, often called a loss damage waiver, says the company will not hold you responsible for damage to the rental car, or will reduce what you owe. Supplemental liability insurance raises the amount of third-party liability coverage above what the rental includes. Personal accident and personal effects coverage add medical and belongings protection.",
          "The collision damage waiver is the largest and most expensive add-on. Its price is often $15 to $35 per day, depending on location and vehicle class.",
        ],
      },
      {
        heading: "Where you may already have coverage",
        paragraphs: [
          "Before you buy anything, check three sources. Your personal auto policy may extend collision and comprehensive coverage to rental cars in the United States, subject to your deductible and policy limits. Some credit cards offer rental car damage coverage, but usually only if you pay the full rental with that card and decline the company's waiver. Some health and life policies cover medical costs and accidental death during travel, so you may not need the accident add-on.",
          "Credit card coverage is often secondary, which means it pays only after your personal auto policy. Many cards exclude certain vehicles, such as trucks, vans, luxury cars, or rentals longer than a set number of days. Read the benefit guide your card issuer provides, not just the marketing page.",
        ],
      },
      {
        heading: "A worked comparison",
        paragraphs: [
          "Suppose you rent a midsize car for five days at $60 per day, which is $300 before taxes and fees. The collision damage waiver costs $25 per day, or $125 for five days. Your personal auto policy has a $1,000 collision deductible.",
          "Option A is to buy the waiver. If the car is damaged, the company usually waives your responsibility, subject to the contract terms. Your total extra cost is $125. Option B is to decline the waiver and rely on your personal policy. If the car is damaged, you may pay the $1,000 deductible, and your policy may not cover loss-of-use fees or administrative charges that rental companies add. Option B costs nothing up front, but a single claim could cost far more than $125.",
          "Neither option is always right. If you have no personal auto policy, or a very high deductible, the waiver may be worth it. If you have a low deductible and a card that covers rentals, you may safely decline it. The point is to make the choice on purpose, using your own numbers.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistake is declining every add-on without checking the personal policy, then learning later that the policy excludes rental cars or has a low limit. The second is assuming a credit card covers everything. If you book with one card and pay with another, the coverage may not apply.",
          "Another mistake is ignoring the contract's damage and loss-of-use language. Inspect the car with the agent, photograph every side and the interior, and note existing damage on the form before you drive away.",
        ],
      },
      {
        heading: "Checklist before you decline",
        paragraphs: [
          "Call your auto insurer and ask whether rental cars are covered for collision and comprehensive, what your deductible is, and whether loss-of-use fees are included. Check your credit card benefit guide for rental coverage, secondary or primary status, excluded vehicles, and maximum rental length. Photograph the car before leaving the lot. Keep your rental agreement and card receipts.",
        ],
      },
    ],
    faq: [
      {
        q: "Does my personal auto policy cover rental cars?",
        a: "Often it does, for collision and comprehensive, but this varies by insurer, policy, and country. Call your insurer and ask specifically about rental vehicles and any limits.",
      },
      {
        q: "Is liability coverage included in the rental?",
        a: "Most rentals include a basic amount of third-party liability coverage required by law. The amount may be lower than what you carry on your own car, which is why some people buy supplemental liability.",
      },
      {
        q: "Do I need the add-on if I am traveling outside the country?",
        a: "Coverage rules change abroad. Many personal auto policies and credit cards exclude some countries or have shorter coverage periods there. Check before you travel and ask whether the rental company's waiver is required by local law.",
      },
      {
        q: "What are loss-of-use fees?",
        a: "They are charges a rental company may add for the days a damaged car is out of service, even if it was not driveable. They are separate from the repair bill, and some personal policies do not cover them.",
      },
      {
        q: "What should I do if the rental company charges me for damage I did not cause?",
        a: "Ask for an itemized estimate and the inspection report, compare them with your photos, and dispute the charge with the card issuer if needed. Keep all written communication and note the deadline for disputes.",
      },
    ],
  },
  {
    id: "flood-insurance-standard-policies-gap",
    title: "Flood insurance: why a standard home policy often does not cover floods",
    summary: "Why most homeowners policies exclude flood damage, how flood insurance is bought, and how to decide whether you need it.",
    category: "home",
    minutes: 9,
    updated: "2025-07-01",
    sections: [
      {
        heading: "The gap most homeowners do not notice",
        paragraphs: [
          "A standard homeowners policy covers many sudden events, such as fire, wind, and theft. It usually excludes damage from flooding, which insurers define as water rising over the ground from a body of water or an unusual surface accumulation. Rain that backs up through a drain or seeps through a foundation may also fall outside the standard policy, depending on the wording.",
          "This gap surprises many owners because flooding can happen far from a coast or a river. Heavy storms can overwhelm local drainage, and a home on a low lot can take in water even when the nearest river is miles away.",
        ],
      },
      {
        heading: "Where flood coverage usually comes from",
        paragraphs: [
          "In the United States, flood insurance is commonly bought through the National Flood Insurance Program, sold by private insurers under federal rules, or through a private flood policy. Lenders often require flood coverage if a home is in a mapped high-risk area and has a federally backed mortgage. Other countries have their own schemes, so check the rules where you live.",
          "Premiums depend on flood zone, elevation, building type, age, and coverage amount. Many policies have a waiting period before they take effect, often about 30 days, so buying coverage after a storm forecast may be too late.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Suppose a home is worth $300,000 to rebuild, and its contents are worth $60,000. A flood policy might offer building coverage up to $250,000 and contents coverage up to $100,000, each with its own deductible, for example $2,000 for the building and $2,000 for contents. The actual limits and prices vary widely, so treat these numbers only as a way to understand the structure.",
          "If floodwater causes $40,000 of damage to the building, the policy pays the damage minus the deductible, or $38,000, assuming the damage is covered. Without flood coverage, the same owner would pay the full $40,000 from savings or a loan. The question is whether you could absorb that cost without damage to your finances.",
        ],
      },
      {
        heading: "How to decide whether you need it",
        paragraphs: [
          "Start with the official flood map for your address, which is available from the national or local flood authority. A location outside a high-risk zone does not mean zero risk, but it lowers the chance of a large loss. Look at drainage history, nearby construction, and whether the home has flooded before. Ask neighbors, and check the seller's disclosure for past water damage.",
          "Even a lower-risk home can benefit from coverage if a flood would be hard to pay for. Compare the yearly premium with the cost of repairs and the value of your savings. For many owners, the premium is small enough that the protection is worth reviewing each year.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The first mistake is assuming the homeowners policy covers water damage of every kind. Read how the policy defines flood, surface water, and sewer backup, because each can be treated differently. The second is waiting until a storm is in the forecast, when the waiting period may prevent coverage from starting in time.",
          "The third mistake is buying a policy for the building but not the contents, or the reverse. Furniture, appliances, and flooring can each cost a lot to replace, and they may be covered under separate limits.",
        ],
      },
      {
        heading: "Checklist",
        paragraphs: [
          "Look up the flood zone for your address. Ask your insurer whether the homeowners policy excludes flood and whether sewer backup is covered. Get quotes for flood coverage and note the waiting period. Check building and contents limits against the rebuild cost, not the sale price. Save your policy number and agent contact where you can find them quickly.",
        ],
      },
    ],
    faq: [
      {
        q: "Does a standard homeowners policy ever cover flood?",
        a: "It generally does not cover flooding from rising water. Some damage caused by a sudden event that results from wind or fire may still be covered, so read your policy's exact wording.",
      },
      {
        q: "How long before a flood policy starts?",
        a: "Many flood policies have a waiting period, often around 30 days. Some situations allow a shorter wait, but do not assume coverage will start in time for a forecast storm.",
      },
      {
        q: "Will my mortgage lender require flood insurance?",
        a: "If your home is in a mapped high-risk area and the loan is federally backed, the lender usually requires it. Lenders in other situations may still recommend it.",
      },
      {
        q: "Is a home outside a flood zone completely safe?",
        a: "No. Flood maps are useful but not perfect, and heavy rain or drainage failure can cause water damage in areas outside high-risk zones.",
      },
      {
        q: "Should renters buy flood insurance too?",
        a: "Renters can buy flood coverage for their belongings. Renters insurance usually does not cover flood, so ask about a separate policy if you live in a flood-prone building.",
      },
    ],
  },
  {
    id: "health-open-enrollment-compare-plans",
    title: "Health insurance open enrollment: how to compare plans without getting lost",
    summary: "A simple method to compare premiums, deductibles, out-of-pocket limits, and networks before you pick a health plan for the year.",
    category: "health",
    minutes: 9,
    updated: "2025-07-08",
    sections: [
      {
        heading: "Why the premium is only part of the cost",
        paragraphs: [
          "The monthly premium is the easiest number to see, so it often drives the decision. But the total yearly cost depends on what you use. A plan with a low premium and a high deductible can cost more than a higher-premium plan if you need several visits, prescriptions, or a hospital stay.",
          "A useful habit is to estimate your likely care for the year, then calculate the premium plus what you would pay for that care under each plan. This turns a confusing set of options into one comparable number.",
        ],
      },
      {
        heading: "The four numbers to compare",
        paragraphs: [
          "Start with the monthly premium, the deductible, the out-of-pocket maximum, and the copay or coinsurance for common services. The out-of-pocket maximum is the most important safety number, because it caps what you pay for covered care in a plan year. Once you reach it, the plan generally pays 100 percent of covered in-network costs for the rest of the year.",
          "Check the copays for primary care, specialists, urgent care, emergency care, and prescriptions. Some plans cover preventive care at no cost even before the deductible, which matters if you need regular check-ups.",
        ],
      },
      {
        heading: "A worked comparison",
        paragraphs: [
          "Imagine two plans for one adult who expects two doctor visits, a few prescriptions, and possibly one minor procedure. Plan A has a $250 monthly premium, a $1,000 deductible, and a $4,000 out-of-pocket maximum. Plan B has a $450 monthly premium, a $500 deductible, and a $2,500 out-of-pocket maximum.",
          "Plan A costs $3,000 in premiums for the year. If the person has $1,500 in covered care, they pay the full $1,500 because it is below the deductible, so the total is $4,500. Plan B costs $5,400 in premiums. With the same $1,500 of care, they pay the first $500 and then 20 percent of the remaining $1,000, which is $200, so the care cost is $700 and the total is $6,100. In this example Plan A is cheaper. If the person needed $8,000 of care, Plan A's out-of-pocket cap would be $4,000 and the total $7,000, while Plan B would be $5,400 plus $2,500, or $7,900. The right choice depends on the care you expect, so run your own numbers.",
        ],
      },
      {
        heading: "Networks and doctor choice",
        paragraphs: [
          "Check whether your current doctors, specialists, and preferred hospital are in network for each plan. A plan that covers the same services but excludes your doctor can create a much higher bill. Networks can change from year to year, so confirm before the enrollment deadline.",
          "If you take regular prescriptions, search each drug on the plan's formulary. Note the tier, any prior authorization rules, and whether the pharmacy you use is in network.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistake is choosing the lowest premium without checking the out-of-pocket maximum. A low premium can hide a high financial risk if you have a serious illness. Another mistake is ignoring the deadline, which can leave you without coverage or with a plan that no longer fits your needs.",
          "People also forget to review plans when their situation changes. A new baby, a new prescription, or a move to another area can change which plan is best.",
        ],
      },
      {
        heading: "Checklist for open enrollment",
        paragraphs: [
          "List your doctors, prescriptions, and expected care for the year. Compare premium, deductible, and out-of-pocket maximum for each plan. Confirm networks and drug coverage. Check whether you qualify for employer contributions or subsidies, and note the enrollment deadline. Save the plan documents and your confirmation.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the difference between a deductible and an out-of-pocket maximum?",
        a: "The deductible is what you pay before the plan starts sharing costs for many services. The out-of-pocket maximum is the most you pay for covered in-network care in a plan year, including deductibles, copays, and coinsurance.",
      },
      {
        q: "Should I always choose the plan with the lowest premium?",
        a: "Not always. A lower premium can come with a higher deductible and a higher out-of-pocket maximum. Compare the total expected cost, including the worst case.",
      },
      {
        q: "Can I change my plan after open enrollment?",
        a: "Usually you can change only during open enrollment or after a qualifying life event, such as marriage, a birth, or losing other coverage. Rules vary by country and plan type.",
      },
      {
        q: "What is a formulary?",
        a: "It is the list of prescription drugs a plan covers, usually grouped into tiers that affect your cost. Check it before you choose a plan if you take regular medicine.",
      },
      {
        q: "Do preventive services count toward the deductible?",
        a: "Many plans cover recommended preventive services with no cost sharing, but the details depend on the plan and the service. Confirm the list in your plan documents.",
      },
    ],
  },
  {
    id: "life-insurance-riders-explained",
    title: "Life insurance riders: which add-ons are worth paying for",
    summary: "What common life insurance riders do, how much they usually add to the premium, and how to decide whether each one fits your situation.",
    category: "life",
    minutes: 8,
    updated: "2025-07-15",
    sections: [
      {
        heading: "What a rider is",
        paragraphs: [
          "A rider is an optional add-on to a life insurance policy. It changes the policy's benefits or adds a feature, usually for an extra premium. Riders do not replace the base coverage. They are useful only if they solve a specific problem you actually have.",
          "Insurers offer many riders, but a few appear most often. The most common are the waiver of premium, accelerated death benefit, child term rider, and guaranteed insurability rider.",
        ],
      },
      {
        heading: "Waiver of premium",
        paragraphs: [
          "A waiver of premium rider keeps the policy in force if you become totally disabled and cannot pay premiums. The definition of disability and the waiting period differ by insurer, so read them carefully. This rider is most useful when your income supports the premiums and you would have trouble paying them during a long illness.",
          "The rider usually costs a small percentage of the base premium. Compare that cost with the value of keeping coverage in place during a disability, especially if you already have disability insurance that covers the same risk.",
        ],
      },
      {
        heading: "Accelerated death benefit",
        paragraphs: [
          "This rider lets you receive part of the death benefit early if you are diagnosed with a terminal illness, and in some policies, a qualifying chronic or critical illness. The payout reduces the amount left for beneficiaries. Some insurers include this benefit at no extra cost, while others charge for it.",
          "Check the conditions for the payout, the amount you can access, and whether any amount is taxed. Confirm the rules with your insurer, because they differ by policy and by country.",
        ],
      },
      {
        heading: "Child term rider",
        paragraphs: [
          "A child term rider adds a small amount of life insurance on your children. It is usually inexpensive, but most families should focus first on coverage for the adult who earns the income. Child coverage can help with final expenses, but it does not replace income protection for a household.",
          "If you add this rider, check whether it can be converted to a permanent policy later, and whether coverage continues into adulthood.",
        ],
      },
      {
        heading: "Guaranteed insurability",
        paragraphs: [
          "This rider lets you buy additional coverage at set times, such as at certain birthdays or after life events like marriage or a new child, without a new medical exam. It can be valuable if your health might decline, because you lock in the option to buy more later.",
          "The option usually has limits, such as a maximum increase per event and a final age after which it ends. Ask for those details before you decide.",
        ],
      },
      {
        heading: "How to decide",
        paragraphs: [
          "Start with the base policy. Make sure the death benefit matches your income replacement and debts. Then ask what problem each rider solves. If you already have disability insurance, a waiver of premium may be less important. If your health is changing, guaranteed insurability may be worth more. If the rider adds cost without a clear benefit, skip it and keep the base policy simple.",
        ],
      },
    ],
    faq: [
      {
        q: "Does a rider increase the death benefit?",
        a: "Some riders, such as an accidental death rider, add a payout in specific situations. Most riders change conditions or features rather than simply raising the main death benefit.",
      },
      {
        q: "Can I add a rider after I buy the policy?",
        a: "Often you must add riders when you first apply, although some are available later. Availability depends on the insurer and the policy type.",
      },
      {
        q: "Do riders cost a lot?",
        a: "It varies. Some riders cost only a few dollars a month, while others add a larger percentage to the premium. Ask for the exact cost of each rider.",
      },
      {
        q: "Will an accelerated death benefit affect taxes?",
        a: "The tax treatment can depend on the situation and the country. Ask a tax professional or the insurer before you rely on the payout.",
      },
      {
        q: "Can I remove a rider later?",
        a: "Many riders can be removed, which may lower the premium. Confirm the process with your insurer, because some riders end automatically at a set age or date.",
      },
    ],
  },
  {
    id: "travel-medical-vs-trip-cancellation",
    title: "Travel medical insurance vs. trip cancellation: which one do you need?",
    summary: "The difference between medical, evacuation, and trip cancellation coverage, and how to match each type to the risks of your trip.",
    category: "travel",
    minutes: 8,
    updated: "2025-07-20",
    sections: [
      {
        heading: "Two different risks",
        paragraphs: [
          "Travel insurance is often sold as one product, but it covers different risks. Trip cancellation or interruption reimburses prepaid, non-refundable costs if you cancel or must come home early for a covered reason. Travel medical insurance pays for medical care while you are away. Emergency evacuation pays to move you to suitable care, which can be very expensive.",
          "Knowing which risk matters most for your trip helps you avoid paying for coverage you do not need or missing the one that protects you.",
        ],
      },
      {
        heading: "When trip cancellation matters most",
        paragraphs: [
          "Trip cancellation is most useful when you have large prepaid costs, such as flights, cruises, tours, or non-refundable hotels. The covered reasons usually include illness, injury, death of a close relative, or a severe weather event that prevents travel. Each policy lists the covered reasons, and a change of mind is usually not covered.",
          "Read the pre-existing condition rules as well. Some policies deny claims related to a condition you had before buying the policy unless you bought the coverage within a set window after your first trip payment.",
        ],
      },
      {
        heading: "When medical coverage matters most",
        paragraphs: [
          "Your home health plan may not pay for care abroad. Some plans cover emergencies overseas, but many have low limits, exclude some countries, or require you to pay first and file later. Medicare in the United States generally does not cover medical care outside the country, with narrow exceptions.",
          "Travel medical coverage is most important for long trips, adventure activities, countries with expensive hospitals, and anyone with a chronic condition who could need care abroad.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Suppose you prepay $4,000 for a two-week trip and buy a policy with trip cancellation coverage of $4,000 and a $150 deductible. You fall ill two days before departure and must cancel. If the policy covers the illness and you have a doctor's note, the claim may pay $3,850 after the deductible, subject to the policy terms.",
          "Now suppose you are not canceling, but you break a leg while hiking abroad. The emergency room, surgery, and two nights in hospital total $28,000. Your home plan does not cover it. A travel medical policy with a $100,000 limit might pay most covered costs, minus your deductible or co-payment. For this risk, cancellation coverage would not help at all.",
        ],
      },
      {
        heading: "How to match coverage to the trip",
        paragraphs: [
          "Start by listing your prepaid costs and the total you could lose if you cancel. Then check your health plan's international coverage. If you are healthy and the trip is short, a basic medical policy may be enough. If the trip is expensive or you have health concerns, consider trip cancellation as well. Evacuation coverage is worth comparing if you travel to remote areas.",
          "Many travelers buy a single comprehensive policy that combines these benefits. Compare the limits for each benefit, not just the headline total.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The first mistake is buying coverage after you have already paid for the trip and then discovering that an illness you had is excluded. The second is assuming a credit card's travel benefit covers everything. Card benefits often have lower limits and specific conditions. The third is forgetting to keep receipts and medical records for a claim.",
        ],
      },
      {
        heading: "Checklist",
        paragraphs: [
          "List your prepaid, non-refundable costs. Check your health plan's coverage abroad. Read the covered reasons for cancellation and the pre-existing condition rules. Compare medical limits and evacuation coverage for your destination. Save the policy number, the insurer's emergency phone number, and copies of your documents.",
        ],
      },
    ],
    faq: [
      {
        q: "Does travel insurance cover changing my mind?",
        a: "Usually not. Most trip cancellation policies cover specific reasons, such as illness, injury, or a covered family emergency. Some offer a cancel-for-any-reason upgrade at extra cost, with strict conditions.",
      },
      {
        q: "Is my health insurance enough when I travel abroad?",
        a: "It depends on your plan. Many domestic plans have limited or no coverage outside the country. Check the international section of your policy or ask your insurer directly.",
      },
      {
        q: "What is emergency medical evacuation?",
        a: "It covers the cost of transporting you to a suitable hospital, sometimes back home, when local care is not adequate. It can be very costly without coverage.",
      },
      {
        q: "When should I buy travel insurance?",
        a: "Buying soon after your first trip payment often gives you the best chance of covering pre-existing conditions and cancellation reasons. Check the policy's deadline.",
      },
      {
        q: "Do I need to file a claim immediately?",
        a: "Follow the policy's deadline and steps. Many insurers ask you to report medical claims promptly and keep receipts, medical notes, and proof of the reason for cancellation.",
      },
    ],
  },
  {
    id: "gap-insurance-car-loans",
    title: "Gap insurance: what it covers when you owe more than your car is worth",
    summary: "How gap insurance works on car loans and leases, when it is worth buying, and how to check whether you already have it.",
    category: "auto",
    minutes: 8,
    updated: "2025-07-22",
    sections: [
      {
        heading: "The problem gap insurance solves",
        paragraphs: [
          "A new car loses value quickly, often faster than the loan balance drops in the first years. If the car is totaled or stolen, your auto insurer pays its actual cash value, which is the market value at the time of loss, minus your deductible. If you still owe more on the loan than that payment, you must cover the difference.",
          "Gap insurance pays that difference, usually up to a set limit. It does not pay your deductible, late fees, or unpaid loan payments, unless the policy says otherwise.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Suppose you finance a car for $30,000 with a small down payment. A year later the loan balance is $27,000, but the car's actual cash value is $22,000. The car is totaled in an accident. Your auto insurer pays $22,000 minus a $500 deductible, which is $21,500. You still owe the lender $27,000 minus the $21,500 payment, which leaves a gap of $5,500.",
          "A gap policy would typically pay that $5,500, subject to its limit and terms. Without it, you would keep making payments on a car you no longer have. The actual numbers depend on your loan, insurer, and how fast the car depreciates.",
        ],
      },
      {
        heading: "When it is worth considering",
        paragraphs: [
          "Gap coverage makes the most sense when you made a small down payment, financed for a long term, or rolled negative equity from an old loan into the new one. It is also more useful on cars that lose value quickly. If you paid cash, or you have built up equity, you probably do not need it.",
          "Leases often require gap coverage or include it. Check your lease agreement, because the lessor may have specific requirements and limits.",
        ],
      },
      {
        heading: "Where to buy it and what it costs",
        paragraphs: [
          "Gap coverage can be bought from the lender, the dealer, or your auto insurer. Dealer and lender versions are often more expensive, sometimes priced as a one-time fee added to the loan. Insurer versions are often cheaper and can be added to your existing auto policy. Compare the cost and the terms before you sign the loan.",
          "If you pay the fee over the loan, you also pay interest on it. That can make a separate policy cheaper over time.",
        ],
      },
      {
        heading: "How to check if you already have it",
        paragraphs: [
          "Some credit cards, membership programs, and auto policies include gap-type protection. Call your insurer and ask whether gap coverage is included or can be added. Read the card's benefit guide if you used the card to buy or lease the car. Confirm the limit, the cars covered, and how the claim is paid.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The first mistake is buying gap coverage without checking whether you already have it, which can waste money. The second is canceling the policy early without asking for a prorated refund when you pay the lender in full or refinance. The third is forgetting that gap coverage does not replace regular collision and comprehensive coverage. You still need those to get the actual cash value payment in the first place.",
        ],
      },
      {
        heading: "Checklist",
        paragraphs: [
          "Find your loan balance and the car's current market value. Estimate the gap. Ask your insurer whether gap coverage is available and what it costs. Check whether a credit card or lease already includes it. Keep the policy with your loan documents, and cancel it only after confirming a refund for unused coverage.",
        ],
      },
    ],
    faq: [
      {
        q: "Does gap insurance cover my deductible?",
        a: "Some policies do, but many do not. Read the policy to see whether the deductible is included in the gap payment.",
      },
      {
        q: "Do I need gap coverage on a used car?",
        a: "It can still help, especially if you borrowed most of the price or the loan is long. Compare the car's value with the loan balance before deciding.",
      },
      {
        q: "Can I buy gap insurance after I buy the car?",
        a: "Often yes, through an auto insurer, although some insurers set age or loan-to-value limits. Ask soon after you buy, because the gap is usually largest in the first years.",
      },
      {
        q: "Does gap insurance pay if the car is repossessed?",
        a: "It is designed for total loss or theft situations. Repossession and missed payments are handled differently, so contact your lender if you are struggling with payments.",
      },
      {
        q: "Will my insurer refund gap coverage if I pay off the loan early?",
        a: "Many policies provide a prorated refund for the unused term. Confirm the cancellation terms and ask for the refund in writing.",
      },
    ],
  },
];
