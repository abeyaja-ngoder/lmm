// Lesson library for InsuranceTutor. Content is general education, not advice.
export const CATEGORIES = ['health', 'life', 'auto', 'home', 'travel', 'claims'];

export const LESSONS = [
  {
    id: 'claim-denied-what-to-do',
    category: 'claims',
    title: 'Your claim was denied: what to do next',
    summary: 'A denial is often the start of a review, not the end. Here is how to read the letter and build a clear appeal.',
    updated: '2025-01-15',
    minutes: 6,
    sections: [
      {
        heading: 'Read the denial letter closely',
        paragraphs: [
          'Every denial should state a reason and cite a policy section. Find both before you do anything else. Common reasons include a coverage exclusion, a missing document, a service that was not pre-approved, or a claim filed after the deadline.',
          'Write down the date you received the letter. Most policies give you a fixed window to appeal, often 180 days for health claims, and the clock starts on that date.'
        ]
      },
      {
        heading: 'Gather the evidence that answers the reason',
        paragraphs: [
          'An appeal works best when it answers the exact reason given. If the insurer says a treatment was not medically necessary, ask your doctor for a short letter explaining why it was. If the reason is a missing receipt, send the receipt with a note that points to it.',
          'Keep copies of everything you send. Send by a method that gives you proof of delivery.'
        ]
      },
      {
        heading: 'Write a short, factual appeal',
        paragraphs: [
          'State your policy number, the claim number, the date of loss, and the amount in dispute. Quote the denial reason, then explain in two or three sentences why you disagree, referring to the specific policy language that supports you.',
          'Ask for a written decision and the name of the reviewer. If the insurer does not reply within the timeframe in your policy, follow up in writing.'
        ]
      },
      {
        heading: 'Know when to escalate',
        paragraphs: [
          'If an internal appeal fails, many countries and US states offer an external review by an independent party. For health insurance in the US, a state insurance regulator can often help. Check your policy for the exact steps.'
        ]
      },
      {
        heading: 'Common reasons claims get denied, and how to respond',
        paragraphs: [
          'Coverage exclusion: the service is listed as not covered, such as cosmetic procedures or certain experimental treatments. Your appeal must show that a different part of the policy applies. Saying the care was important is not enough on its own.',
          'Prior authorization: the plan requires approval before a service, and it was skipped. Ask your provider whether they submitted a request. If they did not, many plans still allow a retroactive review when the care was urgent. Ask for that review in writing.',
          'Out-of-network provider: the plan pays less or nothing for care outside its network. If in-network care was not available nearby, ask the insurer for a network exception. Include the search you made, such as the names of providers you called and the dates.',
          'Missing or incomplete information: the insurer needs an itemized bill, a diagnosis code, or a signed form. This is the easiest denial to fix. Send the missing item with a one-page cover note that lists each document you included.',
          'Late filing: the claim arrived after the deadline. Show the date you first sent it, or any record that proves the delay was not your fault, such as a hospital that delayed billing.'
        ]
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'Suppose an emergency room visit costs $3,200 and the insurer denies the claim as out-of-network, even though the hospital was your nearest emergency facility. Your plan summary says emergency care is covered at in-network rates no matter where you receive it. That is a specific policy statement you can quote.',
          'Your appeal could read: \"I am appealing claim 12345 dated March 3. The denial cites out-of-network status. Section 4.2 of my plan states that emergency services are covered at in-network cost-sharing regardless of network status. I ask that the claim be reprocessed under that section. A copy of the summary and the emergency room record are enclosed.\" That letter is short, cites the rule, and leaves the reviewer nothing to guess.'
        ]
      },
      {
        heading: 'Keep a simple log',
        paragraphs: [
          'Create a one-page log with the date of every call, the name of the representative, the reference number, and what they promised. Phone calls rarely settle a dispute on their own, but a clear log makes your written follow-up stronger and shows a pattern if the problem repeats.'
        ]
      }
    ],
    faq: [
      { q: 'What if the insurer keeps asking for the same documents?', a: 'Reply in writing with a list of what you already sent, including dates and tracking numbers. Ask them to name the specific document still missing and the policy section that requires it.' },
      { q: 'Can I appeal after the deadline?', a: 'Sometimes. Some insurers accept late appeals if you can show a good reason. Ask in writing and keep the response.' },
      { q: 'Should I hire someone to help?', a: 'For large or complex claims, a licensed public adjuster or an attorney may help. Get a fee agreement in writing before you sign anything.' }
    ]
  },
  {
    id: 'deductible-vs-out-of-pocket-max',
    category: 'health',
    title: 'Deductible vs. out-of-pocket maximum, explained',
    summary: 'Two numbers decide how much you pay in a year. Understanding both helps you compare plans honestly.',
    updated: '2025-01-22',
    minutes: 5,
    sections: [
      {
        heading: 'Defining the deductible',
        paragraphs: [
          'An insurance policy’s total annual cost is made up of two parts. To compare policies accurately, you need to look at both figures.',
          'The deductible is the amount of money you have to pay first, before the insurance company pays anything. If your deductible is $2,000, you have to pay the first $2,000 of your medical bills.',
          'Your insurance may pay for some health care costs before you have reached your deductible. Look at the Summary of Benefits to be sure.'
        ]
      },
      {
        heading: 'Defining the out-of-pocket maximum',
        paragraphs: [
          'The out-of-pocket maximum is the second most important figure to consider. It is the absolute most you will have to pay for covered services, in network, during the policy year. Once you reach this amount, the insurance company pays 100% of any other covered costs for the rest of the policy year.',
          'Premium costs do not count toward your out-of-pocket maximum.'
        ]
      },
      {
        heading: 'A straightforward strategy for comparing policies',
        paragraphs: [
          'To find the plan that is best for you, estimate the cost of the medical care you expect to receive in the coming year. Include routine check-ups, medication costs, and costs for any planned treatments. Then add these costs to the annual cost of your premiums. In a year with little medical care, plans with higher deductibles and lower premiums usually cost less. In a year with major care, plans with lower deductibles and higher premiums often cost less, because your spending reaches the out-of-pocket maximum sooner.'
        ]
      },
      {
        heading: 'Case study: a comparison of two plans',
        paragraphs: [
          'Plan A’s premium is $500 a month ($6,000 a year), with a deductible of $1,000 and an out-of-pocket maximum of $4,000. Plan B’s premium is $350 a month ($4,200 a year), with a deductible of $5,000 and an out-of-pocket maximum of $7,000. For this example, we’ll say your covered medical costs, such as prescriptions and specialist visits, are $2,500.',
          'Under Plan A, you pay your $1,000 deductible, plus 20% of the remaining $1,500 ($300). This brings your out-of-pocket medical costs to $1,300, and your total cost for the year, premium included, to $7,300. With Plan B, you pay the entire $2,500, making the total cost for the year $6,700.',
          'Say you need surgery costing $25,000. With Plan A, you reach your out-of-pocket maximum of $4,000, so you pay a total of $10,000 that year. With Plan B, you pay up to your limit of $7,000, which brings your yearly cost to $11,200. In this case, it is clearly more cost-effective to pay more in premiums each month. When comparing plans, consider a regular year as well as a year when you may have more expensive medical expenses.'
        ]
      },
      {
        heading: 'Frequent errors',
        paragraphs: [
          'Many people only look at the premium price when choosing coverage. High out-of-pocket maximums come with low premiums, but they provide very little protection in the event of an expensive medical emergency.',
          'Some costs are not subject to the deductible. Copays for office visits often must be paid before the deductible has been met.',
          'Costs vary across hospitals and facility locations. If you go to a hospital outside the plan network, you may have separate deductibles and maximums, and a larger bill than expected. You can also get a larger bill if an out-of-network doctor treats you at an in-network facility.'
        ]
      },
      {
        heading: 'Pre-selection checklist',
        paragraphs: [
          'Think about the services you will use most often and the three most expensive treatments you may need. Check whether your preferred providers are in network. Do the same for your medications to see whether they are covered and what tier they are on the plan’s formulary. For each plan under consideration, calculate the expected costs for the year. Keep the plan summary to help verify the medical bills you receive.'
        ]
      }
    ],
    faq: [
      { q: 'Is a higher deductible always more economical?', a: 'It depends on the level of care you use during the year. Although high deductible plans may have lower premium costs, if you require more than minimal care you may end up paying much more, because you first have to meet the high deductible.' },
      { q: 'Are Health Savings Accounts (HSAs) beneficial?', a: 'If you choose a high deductible plan, you may be able to open a health savings account (HSA), which lets you pay medical expenses with pre-tax dollars, depending on where you live. Tax benefits of HSAs vary by country.' },
      { q: 'Does the deductible reset annually?', a: 'For most plans, yes. Be sure to confirm the exact start date of your policy, because some do not follow the standard calendar year.' },
      { q: 'Do out-of-network expenses contribute to the maximum?', a: 'In most cases, separate spending limits apply to in-network and out-of-network care. Consult your plan summary for the specific limits for each.' }
    ]
  },
  {
    id: 'term-vs-whole-life',
    category: 'life',
    title: 'Term life vs. whole life: which fits your situation',
    summary: 'Term covers a fixed period at lower cost. Whole life lasts your whole life but costs more. Here is how to decide.',
    updated: '2025-02-03',
    minutes: 7,
    sections: [
      {
        heading: 'Term life insurance',
        paragraphs: [
          'Term life pays a benefit if you die during a set period, such as 10, 20, or 30 years. It is usually the lower-cost option, which makes it a common choice for covering a mortgage or raising children.',
          'If the term ends and you are still alive, coverage stops unless you renew, and renewal is often much more expensive.'
        ]
      },
      {
        heading: 'Whole life insurance',
        paragraphs: [
          'Whole life lasts for your entire life as long as premiums are paid. It includes a cash value component that grows over time. Premiums are higher and fixed, and the cash value usually grows slowly in the early years.',
          'Fees and surrender charges can reduce what you get if you cancel early. Ask for an illustration that shows the numbers at different ages.'
        ]
      },
      {
        heading: 'How to decide',
        paragraphs: [
          'Start with the question: who depends on my income, and for how long? A common approach is to buy term coverage that lasts until your largest debts are paid off and your children are independent. Whole life can make sense for estate planning or lifelong needs, but it is a bigger financial commitment.'
        ]
      },
      {
        heading: 'Illustrative example: a self-employed parent with no employer cover',
        paragraphs: [
          'This is an illustration built from common situations. It is not a real person\'s story. Imagine a 42-year-old who runs a small consulting business and earns $85,000 a year. There is no group life policy through work. The household has a $180,000 mortgage with 15 years left, a $15,000 car loan, one child aged 6, and $25,000 in savings. The family would need about $50,000 a year from the policy for 12 years to keep up their routine, which comes to $600,000, plus $195,000 to clear the mortgage and car loan and $15,000 for final costs. That totals $810,000.',
          'Subtract the $25,000 in savings, and the gap is about $785,000. A 15-year term policy at that amount would end around the time the mortgage is paid off and the child is nearing adulthood. Because the coverage is only needed while those debts and dependants exist, the term length matches the need rather than running for life.',
          'These figures are a teaching example, not a quote. A self-employed person may also want to review disability cover, since lost income from illness is a bigger risk for many business owners. Premiums depend on age, health, tobacco use, the insurer, and your location, so get at least three quotes for the same amount and term.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'Buying a whole life policy because an agent calls it an investment. If you want investment growth, compare it with retirement accounts and index funds, which usually have lower fees.',
          'Choosing a term that ends too early. If the policy expires while the mortgage is still large, renewing later can cost much more or require new medical underwriting.',
          'Forgetting to update coverage after big changes. A new child, a new home, or a divorce can all change how much coverage is needed. Review the policy every few years.',
          'Not naming a beneficiary or checking the beneficiary form. The payout follows the form, not your will, so keep it current.'
        ]
      },
      {
        heading: 'Questions to ask an agent',
        paragraphs: [
          'What is the total cost over 20 years, not only the first year? Is the premium guaranteed or can it rise? Can I convert a term policy to a permanent policy later, and until what age? What is excluded, such as suicide in the first two years or certain hazardous activities? Written answers to these questions are worth more than verbal reassurance.'
        ]
      }
    ],
    faq: [
      { q: 'Does life insurance pay out tax-free?', a: 'In many countries, including the US, the death benefit is generally income-tax-free to beneficiaries, but rules differ. Interest earned or certain ownership structures can change the result, so check with a tax professional.' },
      { q: 'What happens if I stop paying premiums?', a: 'Term coverage ends. Whole life may have a grace period, a reduced paid-up benefit, or a cash surrender value. Read the policy before you stop paying.' },
      { q: 'How much coverage do I need?', a: 'A common rule of thumb is 10 to 12 times your annual income, adjusted for debts, savings, and other coverage.' },
      { q: 'Is the cash value a good investment?', a: 'It depends on fees, the insurer, and your goals. Compare it with other savings options before you decide.' }
    ]
  },
  {
    id: 'auto-liability-limits',
    category: 'auto',
    title: 'Auto liability limits: how much is enough',
    summary: 'Liability coverage pays other people when you cause a crash. The minimum required by law is often too low.',
    updated: '2025-02-10',
    minutes: 5,
    sections: [
      {
        heading: 'What liability covers',
        paragraphs: [
          'Liability coverage pays for injuries and property damage you cause to other people. It does not pay for your own car or your own injuries. Limits are usually written as three numbers, such as 50/100/50: bodily injury per person, bodily injury per accident, and property damage per accident, in thousands of dollars.'
        ]
      },
      {
        heading: 'Why minimum limits can fall short',
        paragraphs: [
          'Legal minimums in many places were set years ago and do not reflect current medical or repair costs. A serious injury can easily exceed a low limit, and any remaining amount may be pursued from your personal assets.',
          'Consider a worked example. Suppose you cause a crash that injures two people. Each person has medical bills of $60,000, and their combined lost wages are $30,000. With a 50/100/50 policy, bodily injury pays up to $50,000 per person, so each injured person is short by $10,000 on medical bills alone, and the lost wages are not fully covered either. The gap is your responsibility, and an injured person can sue you to collect it.'
        ]
      },
      {
        heading: 'Worked example: the cost of a higher limit',
        paragraphs: [
          'Start with a simple test. Add up the value of your home equity, savings, retirement accounts you can access, and expected income over the next several years. That total is roughly what an injured person could try to collect from you if a claim exceeded your policy.',
          'Now compare quotes. A household with a $250,000 home and $80,000 in savings might find that moving from 50/100/50 to 100/300/100 adds only a modest amount to the yearly premium, while protecting far more than the cost. Use your own quotes, because prices vary widely by driver record, vehicle, and location.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'Many drivers buy the state minimum to save money and never look again. Others choose the same limits they had years ago, even after buying a home or earning more. A third common mistake is assuming that liability limits also protect your car. They do not. Liability only pays other people.',
          'Another trap is ignoring the umbrella policy. If your total assets are above your auto limits, an umbrella policy adds protection for a relatively small yearly cost. It usually requires you to carry higher auto liability limits first.'
        ]
      },
      {
        heading: 'Checklist before you choose',
        paragraphs: [
          'Check your current limits on your declarations page. Estimate your total assets and yearly income. Ask for quotes at three levels, such as 50/100/50, 100/300/100, and 250/500/100. Confirm whether the quote includes uninsured motorist coverage, which pays for your injuries if the other driver has no insurance. Re-check your limits when you buy a home, get married, or change jobs.'
        ]
      }
    ],
    faq: [
      { q: 'Does liability pay for my car repairs?', a: 'No. Collision coverage pays for your own vehicle after an accident, and comprehensive covers other non-crash damage.' },
      { q: 'Will a higher limit raise my premium?', a: 'Usually, but often by less than people expect. Compare quotes at several limits before deciding.' },
      { q: 'What do the three numbers in 100/300/100 mean?', a: 'They are the most the insurer pays for bodily injury to one person, the most for bodily injury in one accident, and the most for property damage in one accident. All are shown in thousands of dollars.' },
      { q: 'Do I need an umbrella policy?', a: 'Consider one if your assets or future income are at risk. It adds liability protection above your auto and home limits, and it is often inexpensive per million dollars of coverage.' },
      { q: 'Is my state minimum enough?', a: 'Rarely for people with savings, a home, or steady income. Minimums are a legal floor, not a recommendation. Check your state insurance department website for the current rules.' }
    ]
  },
  {
    id: 'renters-insurance-basics',
    category: 'home',
    title: 'Renters insurance: what it covers and what it costs',
    summary: 'Your landlord insures the building, not your belongings. Renters insurance fills that gap for a modest price.',
    updated: '2025-02-18',
    minutes: 5,
    sections: [
      {
        heading: 'What renters insurance covers',
        paragraphs: [
          'Most renters policies have three parts. Personal property covers your belongings if they are damaged, destroyed, or stolen, including some items away from home. Liability covers legal costs and damages if someone is injured in your home or you accidentally damage someone else’s property. Additional living expenses pay for temporary housing and meals if a covered event, such as a fire, makes your home unlivable.',
          'Each part has its own limit. The personal property limit is the most the insurer will pay for your belongings in total. Liability limits are usually offered in amounts such as $100,000 or $300,000, and a higher limit often costs only a little more.'
        ]
      },
      {
        heading: 'A simple example',
        paragraphs: [
          'Suppose a renter owns furniture, electronics, clothing, and kitchen items worth about $25,000 in total. A pipe bursts and the apartment is damaged, and the renter must stay in a hotel for three weeks. Personal property coverage would help replace damaged items, and additional living expenses would help pay the hotel and meals, as long as the event is a covered cause and the limits are high enough.',
          'Now suppose the renter has only $10,000 of personal property coverage. Even with a good claim, the payout could fall well short of what it would cost to replace everything. This is why the inventory step below matters.'
        ]
      },
      {
        heading: 'Making a home inventory',
        paragraphs: [
          'Before you buy, list your major items with approximate purchase dates, brands, and values. Group them by room, such as bedroom, kitchen, and living room. Take photos or a short video that shows each room and the items in it, and open closets and drawers so they are visible. Store a copy of the list and media outside the home, such as in cloud storage or with a relative.',
          'Keep receipts for expensive items, and update the list once or twice a year or after a big purchase. A current inventory makes claims faster and helps you choose a personal property limit that matches what you own.'
        ]
      },
      {
        heading: 'Actual cash value or replacement cost',
        paragraphs: [
          'Actual cash value pays what your items were worth at the time of loss, after depreciation. Replacement cost pays what it costs to buy comparable new items, usually up to your limit. Replacement cost policies cost more, but the difference in payout can be large for electronics and furniture that lose value quickly.',
          'Read which one your policy uses before you need to file. Some policies pay actual cash value first and release the rest of the replacement cost after you buy new items and submit receipts, so keep track of that deadline.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The most common mistake is buying the cheapest policy without checking the personal property limit. Renters often insure far less than their belongings are worth. Another mistake is assuming the landlord’s policy covers your things. It usually covers the building only.',
          'Some renters also forget about roommates. If you share an apartment, check whether each person needs a separate policy, and confirm who is listed as the named insured.'
        ]
      },
      {
        heading: 'Checklist before you buy',
        paragraphs: [
          '1. Check your lease for any insurance requirement and the minimum liability amount it names.',
          '2. Make a room-by-room inventory with values and photos, and store a copy outside your home.',
          '3. Choose a personal property limit that would cover replacing everything you own.',
          '4. Pick liability limits of at least $100,000, and compare the cost of $300,000.',
          '5. Ask whether the policy uses actual cash value or replacement cost, and whether a deductible applies.',
          '6. Ask about flood and earthquake coverage, which are usually separate policies.',
          '7. Compare quotes from at least three insurers, and ask about bundling with auto coverage.'
        ]
      }
    ],
    faq: [
      { q: 'Does renters insurance cover floods?', a: 'Usually not. Flood coverage is typically a separate policy through a flood insurer or a national program, and it can have a waiting period before it starts.' },
      { q: 'Is it required by my landlord?', a: 'Many leases require it, and some require a minimum liability limit. Check your lease before you sign, and keep proof of coverage on file for your landlord.' },
      { q: 'Does it cover my belongings when I travel?', a: 'Many policies cover personal property away from home, often up to a percentage of your personal property limit. Check the exact percentage and any sub-limits for items such as jewelry or electronics.' },
      { q: 'Will it pay if my roommate causes damage?', a: 'It depends on the policy and who is named on it. Liability coverage may apply to people who live in your home, so confirm the wording with your insurer.' },
      { q: 'Does it cost much?', a: 'For many renters it is a modest monthly amount, but the price depends on location, claim history, deductible, and limits. Get quotes at two or three coverage levels so you can compare.' }
    ]
  },
  {
    id: 'travel-insurance-preexisting',
    category: 'travel',
    title: 'Travel insurance and pre-existing conditions',
    summary: 'Pre-existing conditions are the most common reason travel claims are denied. Learn the rules before you buy.',
    updated: '2025-03-01',
    minutes: 6,
    sections: [
      {
        heading: 'What counts as pre-existing',
        paragraphs: [
          'Most policies define a pre-existing condition as an illness or injury that you had, took medication for, or sought treatment for within a set period before the trip. That look-back period is often 60 to 180 days, and it varies by insurer. Some policies also exclude conditions that became unstable, meaning your doctor changed your treatment, dosage, or advice in that period.',
          'Definitions vary, so read the exact wording in the policy. A condition you never discussed with a doctor may still count if the policy says it does, and a chronic condition may count even when it feels well controlled.'
        ]
      },
      {
        heading: 'A simple example',
        paragraphs: [
          'Suppose you have asthma and used an inhaler last month, and your trip is in 40 days. If the policy has a 60-day look-back, the asthma may be treated as pre-existing, and a medical claim related to it could be denied unless a waiver or exception applies. If the look-back is 30 days, the same condition may not count at all.',
          'Now suppose you book a $4,000 trip and buy a policy that costs $250. If you must cancel because of a covered illness and the condition is excluded, you may lose the full $4,000. This is why the wording and dates matter more than the price.'
        ]
      },
      {
        heading: 'The waiver that can help',
        paragraphs: [
          'Some insurers offer a pre-existing condition waiver if you buy the policy within a short window after your first trip deposit, often within about 14 to 21 days, and you are medically fit to travel on the purchase date. If the waiver applies, conditions that would otherwise be excluded may be covered for trip cancellation or medical care.',
          'Missing the window can mean losing the waiver, and fitness to travel is judged on the date you buy, not the date you leave. Check the exact deadline before you pay your first deposit, not after.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The most common mistake is buying a policy after a condition has already changed, then assuming the insurer will cover it. Another mistake is answering the medical questions loosely. A wrong or incomplete answer can give the insurer grounds to deny a claim later, even if the condition was not the cause.',
          'Many travelers also assume their health plan covers care overseas. Some plans cover emergencies abroad only partly, and some do not cover medical evacuation at all. Check both before you rely on either one.'
        ]
      },
      {
        heading: 'Before you travel',
        paragraphs: [
          'List your conditions, medications, and recent doctor visits, and ask the insurer in writing whether each one is covered and whether a waiver is available. Keep a short letter from your doctor that lists your conditions, medications, and recent changes, and carry it with your travel documents. A written answer is far easier to rely on than a verbal one.',
          'Save every email and quote, and write down the name of the person you spoke with and the date. If you do not get a clear answer, ask for the answer in writing before you pay.'
        ]
      },
      {
        heading: 'Checklist before you buy',
        paragraphs: [
          '1. List every condition, medication, and recent doctor visit in the past year.',
          '2. Find the pre-existing look-back period in the policy and the exact waiver deadline.',
          '3. Ask in writing whether each condition is covered and whether a waiver applies.',
          '4. Confirm trip cancellation covers the reasons you are most likely to need.',
          '5. Check the policy for medical evacuation and the limit for emergency care abroad.',
          '6. Compare the cost of the policy with the total trip cost you could lose.',
          '7. Keep your quote, policy, doctor letter, and receipts together in one folder.'
        ]
      }
    ],
    faq: [
      { q: 'Does travel insurance replace health insurance abroad?', a: 'Not always. Check whether your health plan covers care overseas, whether it pays for emergencies only, and whether your travel policy includes medical evacuation.' },
      { q: 'What is trip cancellation coverage?', a: 'It can reimburse non-refundable costs if you must cancel for a covered reason, such as serious illness. The list of covered reasons matters, and some policies exclude cancellations for pre-existing conditions unless a waiver applies.' },
      { q: 'Can I buy a policy after my condition has already changed?', a: 'Often not for that condition. Most insurers will not cover a condition that changed before you bought the policy, unless a specific exception applies. Ask the insurer in writing before you pay.' },
      { q: 'Does a waiver cover everything?', a: 'No. A waiver usually removes the pre-existing exclusion only for conditions that meet the policy terms, and it still depends on your fitness to travel on the purchase date.' },
      { q: 'What should I do if a claim is denied for a pre-existing condition?', a: 'Ask for the denial in writing with the exact clause cited. Compare it with your application answers and your doctor letter, then file a written appeal within the deadline shown in the policy.' }
    ]
  },
  {
    id: 'read-explanation-of-benefits',
    category: 'health',
    title: 'How to read an Explanation of Benefits without confusion',
    summary: 'The EOB is not a bill. It shows what was billed, what the plan allowed, and what you may owe. Here is how to check it line by line.',
    updated: '2025-03-12',
    minutes: 6,
    sections: [
      {
        heading: 'An EOB is a summary, not a bill',
        paragraphs: [
          'An Explanation of Benefits, or EOB, is a statement your insurer sends after a claim is processed. It lists the provider, the date of service, the amount billed, the amount the plan allowed, what the plan paid, and what may be your responsibility. Many people mistake it for a bill and pay too early or too late.',
          'Wait for the provider bill before you pay anything. The bill should match the EOB. If the two documents disagree, call both offices with the claim number in hand.'
        ]
      },
      {
        heading: 'Compare billed and allowed amounts',
        paragraphs: [
          'The billed amount is the provider full price. The allowed amount is what the plan agreed to pay for that service, usually based on a negotiated rate for in-network care. The difference between the two is often written off and is not your debt, if the provider is in network.',
          'If you are out of network, the provider may bill you for the difference. Check the EOB for the words balance billing or non-covered amount, and ask the provider whether they accept the allowed amount as payment in full.'
        ]
      },
      {
        heading: 'Check for common errors',
        paragraphs: [
          'Look for duplicate charges, services you did not receive, and wrong dates. Confirm that the deductible and coinsurance figures match your plan summary. A single wrong code can change your cost by hundreds of dollars.',
          'If you find an error, ask the insurer for a corrected claim and keep a note of the call, including the name of the representative and the date.'
        ]
      },
      {
        heading: 'Worked example: one visit, line by line',
        paragraphs: [
          'Suppose you visit an in-network clinic. The provider bills $240 for the visit. The plan has already allowed $150 for that service under its negotiated rate. Your plan pays 80 percent of the allowed amount after your deductible is met, which is $120. The remaining $30 is your share. The $90 difference between the billed amount and the allowed amount is written off and should not appear as a balance on your bill.',
          'When you open the EOB, you should see the same numbers: billed $240, allowed $150, plan paid $120, you may owe $30. If the provider bill asks for $95 instead, call the billing office before paying and ask them to show how they reached that figure.'
        ]
      },
      {
        heading: 'Read the codes and the remark notes',
        paragraphs: [
          'Each line usually includes a procedure code, which describes the service, and a remark or denial code, which explains any reduction or refusal. Plain-language notes such as "not medically necessary" or "authorization required" tell you what to fix. A denied line is not always final. It often means the provider needs to send more information or that a referral was missing.',
          'Write down the appeal deadline printed on the EOB. In many plans it is 180 days from the date of the notice, but the exact time limit depends on your plan and state law, so check your own document.'
        ]
      },
      {
        heading: 'Track the year in a simple sheet',
        paragraphs: [
          'Create a sheet with the columns date, provider, billed, allowed, plan paid, you owe, and status. Add a row for each EOB. At the end of the year, the total of the you-owe column shows your real medical spending, which you can compare with your out-of-pocket maximum. If your total is near the maximum, planned care may cost less that year because the plan pays 100 percent after the limit is reached for covered in-network services.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The most expensive mistake is paying the amount on the EOB before the provider bill arrives, then receiving a second bill for a different amount. The second mistake is ignoring out-of-network care. If you received treatment from an out-of-network provider, check for balance billing language and ask whether the provider will accept the allowed amount.',
          'Some people also assume a denial is the final answer. Ask the insurer for the specific reason, request the claim review or appeal process in writing, and keep every reply.'
        ]
      },
      {
        heading: 'Checklist when an EOB arrives',
        paragraphs: [
          'Confirm the date of service and the provider name. Compare billed, allowed, and plan paid with the provider bill. Check the deductible and coinsurance against your plan summary. Look for duplicate charges and services you did not receive. Note any denial reason and the appeal deadline. File the EOB in your records folder until the bill is fully settled.'
        ]
      }
    ],
    faq: [
      { q: 'Is an EOB the same as a bill?', a: 'No. An EOB shows how a claim was processed. The provider bill tells you the amount due, and you should pay only after the two match.' },
      { q: 'How long should I keep EOBs?', a: 'Keep them until the claim is fully settled and the provider bill is paid. Tax records and disputes can require older copies, so many people keep them for several years.' },
      { q: 'What if a line on my EOB says denied?', a: 'Read the reason code first. Missing referrals, missing prior authorization, and coding errors are common and often fixable. Ask the provider to resubmit or ask the insurer for a formal review, and keep the reference number.' },
      { q: 'Can I ask the provider for an itemized bill?', a: 'Yes. An itemized bill lists each service and code, which makes it easier to match against the EOB. Request it in writing if the first bill is unclear.' }
    ]
  },
  {
    id: 'hmo-vs-ppo',
    category: 'health',
    title: 'HMO vs. PPO: which network model fits how you get care',
    summary: 'The network type decides which doctors you can see, whether you need referrals, and how much flexibility you get. Pick the model that matches your habits.',
    updated: '2025-03-19',
    minutes: 6,
    sections: [
      {
        heading: 'How an HMO works',
        paragraphs: [
          'A health maintenance organization, or HMO, usually requires you to choose a primary care doctor who coordinates your care. Specialists generally need a referral from that doctor. Out-of-network care is often not covered except in emergencies.',
          'HMOs often have lower premiums and lower out-of-pocket costs for in-network care. The trade-off is less freedom to choose providers on your own.'
        ]
      },
      {
        heading: 'How a PPO works',
        paragraphs: [
          'A preferred provider organization, or PPO, lets you see specialists without a referral and gives you some coverage out of network, usually at a higher cost. Premiums are often higher than HMO premiums.',
          'PPOs suit people who travel often, already have doctors they trust, or expect to see several specialists in a year.'
        ]
      },
      {
        heading: 'Match the plan to your year',
        paragraphs: [
          'List your doctors, your regular prescriptions, and any specialists you expect to need. Then check each plan network directory to confirm they are included. Pay attention to hospitals too, because a doctor in network may practice at a hospital that is not.',
          'Compare the total yearly cost, not only the premium. A cheaper HMO can cost more than a PPO if you need frequent specialist visits and a referral is delayed or denied.'
        ]
      },
      {
        heading: 'Worked example: the same year under two plans',
        paragraphs: [
          'Imagine two plans for one adult. Plan A is an HMO with a $350 monthly premium, which is $4,200 a year. It has a $20 primary care copay, a $25 specialist copay after referral, a $500 deductible, 20 percent coinsurance for hospital care, and a $4,000 out-of-pocket maximum. Plan B is a PPO with a $520 monthly premium, which is $6,240 a year. It has a $30 primary care copay, a $50 specialist copay with no referral, a $1,500 deductible, 20 percent coinsurance, and a $6,000 out-of-pocket maximum. For simplicity, assume routine copays do not count toward either deductible.',
          'In a routine year with two primary care visits and four specialist visits, Plan A costs $4,200 in premiums plus $140 in copays, or $4,340. Plan B costs $6,240 plus $200 in copays, or $6,440. The HMO is $2,100 cheaper.'
        ]
      },
      {
        heading: 'Add one hospital stay',
        paragraphs: [
          'Now add a hospital stay with an allowed in-network cost of $8,000. Under Plan A, you pay the $500 deductible plus 20 percent of the remaining $7,500, which is $1,500. Your share is $2,000, below the $4,000 maximum. Under Plan B, you pay the $1,500 deductible plus 20 percent of the remaining $6,500, which is $1,300. Your share is $2,800, below the $6,000 maximum.',
          'With the hospital stay included, Plan A costs $4,200 + $140 + $2,000 = $6,340. Plan B costs $6,240 + $200 + $2,800 = $9,240. The gap is still about $2,900 in favor of the HMO, but only if you stay in network. If you need an out-of-network surgeon, the HMO may pay nothing for that care, while a PPO covers part of it at a higher cost-sharing level.'
        ]
      },
      {
        heading: 'Questions to ask before you choose',
        paragraphs: [
          'Ask whether your current doctors, your preferred hospital, and the specialists you may need are in the plan network. Ask whether referrals are needed and how long they take. Ask what happens if you travel or move temporarily. Finally, compare total yearly cost at your expected level of care, plus a high-use scenario, rather than focusing only on the monthly premium.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'Many people choose the lowest premium without checking the network. A plan that is cheap on paper can be expensive if your doctor or hospital is excluded. Another mistake is assuming a referral is automatic. Some HMOs require the primary care doctor to submit it, and delays can push a specialist visit into the next month.',
          'Also check whether the plan covers your prescriptions at a pharmacy you use and whether the formulary includes your medicines. A plan that changes drug coverage mid-year can raise costs quickly.'
        ]
      },
      {
        heading: 'Checklist before you enroll',
        paragraphs: [
          'Write down your doctors, hospitals, medicines, and expected visits for the year. Confirm each one is in network with the plan directory. Compare total annual cost under a routine year and a high-use year. Check the out-of-pocket maximum for each plan. Confirm referral rules, emergency coverage, and whether you can switch doctors without a new referral.'
        ]
      }
    ],
    faq: [
      { q: 'Can I switch plans during the year?', a: 'Usually only during open enrollment or after a qualifying life event, such as a move or a change in income. Check your plan rules.' },
      { q: 'Do I need a referral for an urgent visit?', a: 'Emergency care generally does not need a referral. Urgent care rules vary by plan, so check the summary before you go.' },
      { q: 'Is a PPO always more expensive?', a: 'Not always. A PPO costs more in premiums in many markets, but if you use few services, the lower premium of an HMO may still be the better deal. Compare total cost at your expected level of care.' },
      { q: 'What if my doctor leaves the network?', a: 'Ask the insurer for a continuity of care or transition period, which may apply if you are in active treatment. Otherwise, you may need to choose a new in-network doctor during an enrollment period. Check your plan rules.' }
    ]
  },
  {
    id: 'how-much-life-insurance',
    category: 'life',
    title: 'How much life insurance you actually need',
    summary: 'Rules of thumb are a starting point. A simple needs calculation shows the coverage your family would really use.',
    updated: '2025-03-26',
    minutes: 7,
    sections: [
      {
        heading: 'Start with what your family would lose',
        paragraphs: [
          'Life insurance replaces income and covers costs that would continue without you. Begin with your annual take-home pay, then multiply it by the number of years your dependents would need support. A spouse with young children may need support for 15 years or more, while a single person with no dependents may need very little.'
        ]
      },
      {
        heading: 'Add the one-time costs',
        paragraphs: [
          'Include funeral costs, outstanding debts such as a mortgage or car loans, and any large future expenses like college tuition. Subtract assets your family could use right away, such as savings, investments, and existing life insurance through your employer.',
          'The result is a practical coverage target. If the number feels high, it is often because you have not yet subtracted existing assets.'
        ]
      },
      {
        heading: 'Choose a term that matches the need',
        paragraphs: [
          'Set the term length to cover the years when your dependents rely on your income. A 20-year term bought at 35 can cover you until your children are independent and your mortgage is paid off. Review the need every few years, because the amount you need usually drops over time.'
        ]
      },
      {
        heading: 'Worked example: a family of four',
        paragraphs: [
          'Take a 38-year-old parent with take-home pay of $60,000 a year, a spouse who earns $35,000 and would need support, two children aged 6 and 9, a $280,000 mortgage, $20,000 in car loans, and $25,000 in savings. The family would want about 12 years of income replacement, so the income need is roughly $60,000 times 12, which equals $720,000. Add $20,000 for funeral costs, $300,000 for debts, and $100,000 for future college costs. The total need is $1,140,000.',
          'Now subtract what the family already has: $25,000 in savings and $150,000 of group life insurance through the employer. The remaining gap is $965,000. That gap, not a generic multiple, is the number to shop for. Round up to a clean policy amount, such as $1,000,000, and compare 15-year and 20-year term quotes.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The most common mistake is relying only on the employer policy. Group coverage often ends when you change jobs, so the protection can disappear at the worst time. Another mistake is buying far too little because the premium looks high at a young age. Term premiums are lowest when you are healthy and young, so waiting usually costs more.',
          'Many people also forget to update beneficiaries after marriage, divorce, or the birth of a child. A policy pays whoever is named on the form, not whoever is named in a will. Check this every time your family changes.'
        ]
      },
      {
        heading: 'Checklist before you apply',
        paragraphs: [
          'List your annual take-home pay and the number of years your dependents would need it. Add debts, final expenses, and future education goals. Subtract savings, investments, and existing coverage. Choose a term that ends after your largest debt is paid and your youngest child is financially independent. Get quotes from at least three insurers, and ask whether the policy is guaranteed renewable and convertible.'
        ]
      }
    ],
    faq: [
      { q: 'Is employer life insurance enough?', a: 'It is often a useful base, but it may end when you leave the job and may cover only a modest multiple of salary. Check whether it is portable, meaning you can keep it after leaving.' },
      { q: 'Does a stay-at-home parent need life insurance?', a: 'Often yes. Replacing childcare, household management, and other services can cost a great deal, even though no paycheck is lost. Estimate those costs using local hourly rates for similar services.' },
      { q: 'Is the coverage amount the same as the premium I pay?', a: 'No. The coverage amount is the death benefit your beneficiaries receive. The premium is what you pay each month or year to keep the policy in force.' },
      { q: 'How often should I recalculate my needs?', a: 'Review them after major events such as a new child, a home purchase, a divorce, or a large raise. At minimum, check every three to five years, because the amount you need often falls as debts are paid down.' },
      { q: 'Does the death benefit get taxed?', a: 'In most countries and US states, a life insurance death benefit paid to a named beneficiary is generally not treated as ordinary income. Rules vary, so confirm the details for your location with a tax professional.' }
    ]
  },
  {
    id: 'comprehensive-vs-collision',
    category: 'auto',
    title: 'Comprehensive vs. collision: what each one really covers',
    summary: 'These two coverages are often confused. One pays for crashes, the other for everything else that damages your car. Knowing the difference helps you decide.',
    updated: '2025-04-02',
    minutes: 5,
    sections: [
      {
        heading: 'Collision covers crashes',
        paragraphs: [
          'Collision coverage pays to repair or replace your vehicle after it hits another car or an object, such as a guardrail, a pole, or a wall. It applies even when you are at fault, subject to your deductible.',
          'It does not pay for injuries to you or other people. That is the job of liability and medical or personal injury coverage.'
        ]
      },
      {
        heading: 'Comprehensive covers everything else',
        paragraphs: [
          'Comprehensive coverage pays for damage that is not a collision. Common examples include theft, vandalism, fire, hail, flood, falling tree limbs, and hitting an animal. Glass damage is often included or available as an add-on with a separate deductible.'
        ]
      },
      {
        heading: 'When to keep or drop them',
        paragraphs: [
          'Both coverages cost more on newer or financed cars, because lenders usually require them. For an older car with a low market value, compare the yearly premium with the car value minus your deductible. If the premium is close to what you would ever receive, dropping the coverage may make sense.',
          'Set a savings target for repairs or replacement before you drop either coverage, so a single accident does not create a large unexpected bill.'
        ]
      },
      {
        heading: 'Worked example: one car, two claims',
        paragraphs: [
          'Assume your car has an actual cash value of $6,000 just before a loss. Your collision deductible is $500 and your comprehensive deductible is $250. Your collision premium is $380 a year and your comprehensive premium is $150 a year.',
          'Claim one: you clip a guardrail and the repair estimate is $3,800. Collision pays $3,800 minus the $500 deductible, which is $3,300. Comprehensive does not apply because a collision is the cause. Claim two: a hailstorm damages the roof and hood, with a repair estimate of $2,000. Comprehensive pays $2,000 minus the $250 deductible, which is $1,750. Collision does not apply because nothing hit your car.'
        ]
      },
      {
        heading: 'Watch the actual cash value',
        paragraphs: [
          'Insurers usually pay the actual cash value, meaning the market value of the car just before the loss, not what you originally paid. Suppose the same car is now worth $1,800 and the repair estimate is $2,500. Most insurers would declare the car a total loss, because repair costs are more than the car is worth. The payout would be $1,800 minus your $500 deductible, or $1,300.',
          'This is why paying for collision coverage on an older car can be a close call. Check the value on a reputable valuation site and compare it with the premium you pay.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The first mistake is assuming comprehensive covers crashes. It does not. The second is dropping both coverages on a car you still owe money on, which usually breaks the loan terms. The third is forgetting glass coverage. Some policies include it with no deductible, while others apply a separate deductible, so check before you need it.',
          'Many people also forget rental reimbursement. If you need a car while yours is in the shop, this add-on may pay part of a rental, but it is often an optional extra with its own cost.'
        ]
      },
      {
        heading: 'Checklist for choosing',
        paragraphs: [
          'Check the current value of your car. Compare the yearly premium for each coverage with the value minus the deductible. Confirm whether your lender requires either coverage. Decide how much cash you could pay for repairs without borrowing. Ask about glass, rental reimbursement, and roadside assistance as add-ons. Review the choice every year, because the car value falls as it ages.'
        ]
      }
    ],
    faq: [
      { q: 'Does collision pay if I hit a parked car?', a: 'Yes, if you cause the damage and have collision coverage. Liability may also cover the other car owner.' },
      { q: 'Is a deer strike a collision claim?', a: 'Usually it is handled under comprehensive coverage, not collision. Check your policy wording.' },
      { q: 'Do I need both coverages on a leased car?', a: 'Usually yes. Leasing companies typically require both collision and comprehensive coverage with set deductibles, so check your lease contract before choosing lower limits.' },
      { q: 'Does comprehensive cover a flood-damaged car?', a: 'Often yes, because flood is a comprehensive peril in most policies. Your claim may still be reduced by the deductible and the actual cash value, so document the damage carefully.' }
    ]
  },
  {
    id: 'homeowners-what-is-excluded',
    category: 'home',
    title: 'Homeowners insurance: what standard policies leave out',
    summary: 'A standard homeowners policy does not cover every disaster. Learn the common gaps before a storm or flood shows you the problem.',
    updated: '2025-04-09',
    minutes: 6,
    sections: [
      {
        heading: 'The usual structure of a policy',
        paragraphs: [
          'A standard homeowners policy typically covers the dwelling, other structures on the property, personal belongings, loss of use if you cannot live in the home, and liability. Each part has its own limit, and some have sublimits that are much lower than the total.'
        ]
      },
      {
        heading: 'Common gaps',
        paragraphs: [
          'Floods and earthquakes are usually excluded and need separate policies or endorsements. Sewer backup, wear and tear, and gradual water damage are often excluded or limited. Some regions also have separate wind or hail deductibles that are a percentage of the home value.',
          'Valuable items such as jewelry, art, and collectibles often have low sublimits. A scheduled personal property endorsement can raise those limits.'
        ]
      },
      {
        heading: 'How to check your own policy',
        paragraphs: [
          'Read the declarations page for your limits and deductibles. Then look at the exclusions section for the perils that matter where you live. Ask the agent how the dwelling is valued, because a dwelling limit that is too low can lead to underpayment after a large loss.'
        ]
      },
      {
        heading: 'Worked example: three water losses',
        paragraphs: [
          'Compare three events on the same floor, each causing $9,000 in repairs. In the first, a supply line bursts suddenly. Most standard policies treat this as a covered sudden and accidental loss, so the claim would be paid less your $1,000 deductible, or about $8,000 before any depreciation rules apply. In the second, a river floods the floor. Standard homeowners policies usually exclude flood, so without a separate flood policy the payout from this policy would be $0.',
          'In the third, a small leak under the sink runs for six months and rots the subfloor, with repairs of $4,000. Many policies exclude gradual damage, wear, and repeated seepage, so the claim may be denied even though the leak was real. Fixing small leaks promptly protects both your home and your claim.'
        ]
      },
      {
        heading: 'Check the dwelling limit against rebuilding cost',
        paragraphs: [
          'The dwelling limit is the most the insurer pays to rebuild the structure. Suppose rebuilding your home would cost $400,000, but your dwelling limit is $300,000. A partial loss of $200,000 is still paid in full. A total loss would leave a $100,000 gap, because the insurer cannot pay more than the limit. Rebuilding cost is not the same as market value, so ask your agent for a current replacement cost estimate.'
        ]
      },
      {
        heading: 'Watch the sublimits',
        paragraphs: [
          'A sublimit is a lower cap for a specific category, such as jewelry, cash, or business property. Imagine a policy with a $1,500 jewelry sublimit and a wedding ring worth $6,000. The policy would pay at most $1,500, leaving $4,500 uncovered. A scheduled personal property endorsement lists the item and its appraised value, which usually removes the gap for that item.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The biggest mistake is assuming the policy covers every water event. Flood, sewer backup, and gradual leaks are the usual surprises. Another mistake is setting the dwelling limit by the purchase price or the loan amount instead of the rebuilding cost. People also forget to document valuables, which makes claims slower and harder to prove.',
          'Some policies also have a separate wind or hail deductible that is a percentage of the home value. A 2 percent deductible on a $400,000 home is $8,000, which is much higher than a flat $1,000 deductible. Check the declarations page before a storm season.'
        ]
      },
      {
        heading: 'Checklist for your next review',
        paragraphs: [
          'Read the declarations page for limits and deductibles. Compare the dwelling limit with a current rebuilding estimate. Confirm whether flood, earthquake, sewer backup, and wind or hail are covered or excluded. Check sublimits for valuables and ask about scheduled endorsements. Photograph or video your belongings and store the file away from the home. Update the policy after renovations.'
        ]
      }
    ],
    faq: [
      { q: 'Does homeowners insurance cover mold?', a: 'Often only if it results from a covered sudden event, and usually with a low sublimit. Prompt repair of leaks helps prevent this problem.' },
      { q: 'How often should I review my coverage?', a: 'At least once a year and after major renovations, because rebuilding costs change over time.' },
      { q: 'Does a sewer backup rider cost much?', a: 'It is often a modest add-on compared with the cost of a backup cleanup. Ask for a quote, and check whether the sublimit fits your home size.' },
      { q: 'Do I need flood insurance if my mortgage lender does not require it?', a: 'Flood damage is not covered by a standard policy, and many floods happen outside designated high-risk zones. Ask an agent for a quote and weigh it against the cost of repairs.' }
    ]
  },
  {
    id: 'documenting-a-claim',
    category: 'claims',
    title: 'Documenting a claim: photos, receipts, and a clear timeline',
    summary: 'Good documentation is the fastest way to get a claim paid in full. Build your file as the event happens, not weeks later.',
    updated: '2025-04-16',
    minutes: 6,
    sections: [
      {
        heading: 'Record the scene before anything changes',
        paragraphs: [
          'Take wide and close photos or a short video of the damage, the surroundings, and any serial numbers or labels. If it is safe, photograph the area before cleanup. Insurers often ask for proof of the condition at the time of the loss.',
          'Make temporary repairs to prevent more damage, such as covering a broken window, and keep the receipts. Most policies expect you to limit further loss.'
        ]
      },
      {
        heading: 'Keep a simple timeline',
        paragraphs: [
          'Write down the date and time of the event, who you spoke to, what they said, and any reference numbers. A short log in a notes app is enough. Include the dates you sent documents and when you expected a reply.',
          'Save every email and text. If you speak on the phone, send a short follow-up email that summarizes the call and asks the representative to correct anything you have wrong.'
        ]
      },
      {
        heading: 'Gather proof of value',
        paragraphs: [
          'Use receipts, bank or card statements, warranties, and online order history to show what you owned and what it cost. If you do not have receipts, use similar listings from the same period or a written estimate from a repair shop.',
          'Keep the original items or damaged parts until the insurer confirms it does not need to inspect them.'
        ]
      },
      {
        heading: 'Worked example: a water-damaged room',
        paragraphs: [
          'A dishwasher leak soaks a bedroom carpet and a laptop on the desk. Build a short inventory with one row per item: item, purchase date, price paid, proof, and the current replacement cost. For the laptop, you might list a purchase in 2023 for $1,200, a bank statement as proof, and a replacement cost today of $1,000 for a similar model. For the carpet, attach a written estimate from a flooring company for $2,400 to replace it.',
          'Add up the column. In this example, the total claim is $3,400 before deductible and depreciation rules. An inventory with receipts, photos, and estimates lets the adjuster agree quickly, instead of asking for proof one item at a time.'
        ]
      },
      {
        heading: 'Organize one folder for the whole claim',
        paragraphs: [
          'Create one folder, paper or digital, and place the claim number on the first page. Add subfolders for photos, receipts, estimates, correspondence, and payments. Name each file with the date and a short description, such as 2025-04-16 carpet estimate. When an adjuster asks for something, you can send it in minutes.'
        ]
      },
      {
        heading: 'Respond on time and ask in writing',
        paragraphs: [
          'Insurers often set deadlines for proof of loss, recorded statements, and document requests. If you need more time, ask for an extension in writing before the deadline passes, and keep the reply. If the insurer makes an offer, ask for the estimate behind it and compare it line by line with your own quotes.',
          'Do not sign a release or accept a final payment until you understand what it closes. A partial payment is often an advance, not the final settlement.'
        ]
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The most common mistake is throwing away damaged items before photos and an inspection. Another is accepting the first estimate without getting a second quote. People also lose track of deadlines because the timeline lives only in memory. Keep a dated log, even a few lines a day, so you can show exactly what happened and when.',
          'If you give a recorded statement, prepare a short list of facts first, and answer only what you know. Say when you are not sure. Ask for a copy of any recording or written summary.'
        ]
      },
      {
        heading: 'Checklist for any claim',
        paragraphs: [
          'Photograph the damage before cleanup and make only necessary temporary repairs. Write a dated timeline with names, phone numbers, and reference numbers. Gather proof of value from receipts, statements, and estimates. Keep damaged parts until the insurer confirms it does not need them. Save every email and text. Confirm the deadline in writing and do not sign a final release until you agree with the amount.'
        ]
      }
    ],
    faq: [
      { q: 'What if I threw away the damaged item?', a: 'Tell the insurer right away and explain why. Provide photos from before disposal, if you have them, and any proof of value you can find.' },
      { q: 'How long do I have to file a claim?', a: 'Each policy sets a deadline, and it can be short. Report the loss as soon as you can, even if you are not sure of the final amount.' },
      { q: 'Should I give a recorded statement?', a: 'You can ask for a written list of questions first, and you may ask to answer later after reviewing your notes. Stick to facts you know, and ask for a copy of the recording or summary.' },
      { q: 'What if the insurer estimate is much lower than mine?', a: 'Ask for the line-by-line estimate, compare it with your own quotes, and send a written request for reconsideration with supporting proof. If you still disagree, ask about the appraisal or dispute process in your policy.' }
    ]
  }
];

export function getLesson(id) {
  return LESSONS.find((lesson) => lesson.id === id) || null;
}
