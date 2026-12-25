const QUESTIONS = [
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "A state argues that Congress may not create a national disaster insurance corporation because no clause mentions corporations or insurance; which response is strongest?",
    "options": {
      "A": "Congress holds a general police power and may adopt any program that serves public welfare.",
      "B": "The Preamble's reference to the general welfare independently grants Congress authority to form corporations.",
      "C": "Congress may choose appropriate means adapted to a legitimate enumerated end.",
      "D": "Silence in the text reserves the matter to the states unless Congress obtains their consent."
    },
    "answer": "C",
    "explanation": "McCulloch held that Congress may use appropriate, plainly adapted means to carry out enumerated powers, so a corporation is permissible if it serves such a power. Congress has no general police power, the Preamble is not an independent grant of authority, and McCulloch rejected the idea that powers not expressly listed are reserved to the states absent their consent.",
    "id": 1
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "A judge states that a clause means what an informed reader would have understood it to mean at ratification; which approach is the judge using?",
    "options": {
      "A": "Original public meaning originalism, which seeks what the words conveyed when adopted.",
      "B": "Original intentions originalism, which seeks the private purposes held by the individual drafters in Philadelphia.",
      "C": "Common law constitutionalism, which develops meaning gradually through accumulated judicial precedent and experience.",
      "D": "Representation reinforcement, which intensifies review when the political process has broken down for a group."
    },
    "answer": "A",
    "explanation": "The informed reader standard is the hallmark of original public meaning. Original intentions originalism looks to what drafters had in mind rather than how the public understood the words, common law constitutionalism lets doctrine develop through precedent, and representation reinforcement concerns when courts should review legislation closely rather than how to fix meaning.",
    "id": 2
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "A federal court of appeals believes a controlling Supreme Court precedent was wrongly decided and has been weakened by later cases; what should it do?",
    "options": {
      "A": "Refuse to apply the precedent because later reasoning has plainly undermined its foundations.",
      "B": "Weigh the reliance interests itself and overrule the precedent if they appear insubstantial.",
      "C": "Certify the case to a state supreme court and adopt that court's view of federal law.",
      "D": "Apply the directly controlling precedent and leave any overruling to the Supreme Court."
    },
    "answer": "D",
    "explanation": "Vertical stare decisis requires a lower court to follow directly controlling precedent even when its reasoning seems eroded, as Agostini instructed. A court of appeals may not refuse to apply it or conduct its own overruling analysis, and state courts have no authority to settle federal constitutional meaning for a federal appellate court.",
    "id": 3
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "An advocate asks the Court to overrule a constitutional precedent solely because a majority of current justices would have decided it differently; which statement is most accurate?",
    "options": {
      "A": "Constitutional precedents bind the Court permanently unless an amendment formally changes the underlying text.",
      "B": "The Court ordinarily requires a justification beyond disagreement, considering factors such as workability and reliance.",
      "C": "Stare decisis applies with greater force to constitutional cases than to cases interpreting statutes.",
      "D": "Disagreement by a current majority is sufficient because horizontal precedent carries no weight at all."
    },
    "answer": "B",
    "explanation": "The Court has described stare decisis as not an inexorable command but as requiring a special justification, weighing reasoning, workability, consistency, later developments, and reliance. Constitutional precedents can be overruled, they carry less rather than more force than statutory precedents, and they are not weightless.",
    "id": 4
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "A President has filled certain vacancies during Senate breaks for many decades with little objection; how may this practice bear on the clause's meaning?",
    "options": {
      "A": "Long-standing practice may inform interpretation where the text is reasonably open to more than one reading.",
      "B": "Long-standing practice controls even where the constitutional text unambiguously forbids the challenged action.",
      "C": "Practice is irrelevant, because meaning is fixed by the debates at the Philadelphia Convention.",
      "D": "Practice amends the Constitution once it has continued for at least 25 years without challenge."
    },
    "answer": "A",
    "explanation": "In Noel Canning, the Court gave significant weight to historical practice in reading ambiguous text about recess appointments. Practice cannot override clear text, interpretation is not limited to Convention debates, and no period of acquiescence amends the Constitution, which can be changed formally only through Article V.",
    "id": 5
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "A litigant argues that the First Amendment protects a witness who lies under oath because it says Congress shall make no law abridging speech; what is the best critique?",
    "options": {
      "A": "The amendment protects political speech alone, so courtroom testimony falls outside its coverage.",
      "B": "The Speech Clause restrains Congress alone, so state perjury statutes raise no federal question at all.",
      "C": "Text must be read with history, structure, and precedent, which do not treat perjury as protected.",
      "D": "Courts may disregard the text whenever a judge concludes that a literal reading would be unwise."
    },
    "answer": "C",
    "explanation": "A literal reading ignores the historical and doctrinal understanding that the freedom of speech did not include lying under oath. The amendment is not limited to political speech, it applies to states through the Fourteenth Amendment, and rejecting literalism does not give judges license to discard text whenever they dislike the result.",
    "id": 6
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "Which argument about Maryland's tax on the national bank is primarily structural rather than textual?",
    "options": {
      "A": "The word necessary can mean convenient or useful rather than strictly indispensable to an end.",
      "B": "One state's voters cannot be allowed to tax an institution belonging to the people of every state.",
      "C": "The Tenth Amendment omits the word expressly that appeared in the Articles of Confederation.",
      "D": "The Necessary and Proper Clause appears among the powers of Congress rather than among its limits."
    },
    "answer": "B",
    "explanation": "The argument that one state's electorate cannot tax an institution of the whole nation reasons from the arrangement of representation in a federal system, which is structure. The meaning of necessary, the omission of the word expressly, and the placement of the clause are all arguments drawn from the words and organization of the text.",
    "id": 7
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "A court distinguishes what a clause means from how its ratifiers expected it to apply; what follows from that distinction?",
    "options": {
      "A": "The ratifiers' expectations are binding rules that override any general principle stated in the text.",
      "B": "The court has abandoned originalism because every originalist treats expected applications as controlling.",
      "C": "The court must defer to Congress whenever the expected application of a clause remains uncertain.",
      "D": "A principle stated in the text may condemn practices that its ratifiers did not expect it to reach."
    },
    "answer": "D",
    "explanation": "Separating meaning from expected applications allows a fixed principle to reach practices the ratifiers did not anticipate or even accepted. Expectations are evidence rather than binding rules, many originalists draw exactly this distinction, and the distinction does not by itself require deference to Congress.",
    "id": 8
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "A state legislator contends that courts may review election laws more closely when they entrench incumbents by restricting who may vote or organize; which theory best supports this?",
    "options": {
      "A": "The process-based approach associated with footnote 4 of Carolene Products, concerned with political channels.",
      "B": "A strict departmentalism under which each branch decides for itself the validity of its own acts.",
      "C": "The clear mistake rule, under which courts defer unless a violation is plain beyond reasonable dispute.",
      "D": "A liberty of contract theory that protects private economic arrangements against legislative interference."
    },
    "answer": "A",
    "explanation": "Footnote 4 suggested more searching review when laws restrict the political processes that could repeal them. Departmentalism concerns which branch interprets, a clear mistake rule would counsel deference rather than closer review, and liberty of contract concerns economic regulation, not the openness of political channels.",
    "id": 9
  },
  {
    "domain": "judicial_power",
    "chapter": 1,
    "question": "A voter group wants to reverse a Supreme Court ruling on a constitutional question without waiting for the Court; which route is legally available?",
    "options": {
      "A": "A statute passed by a two thirds vote of both houses declaring the Court's interpretation void.",
      "B": "A national referendum in which a majority of voters rejects the Court's reading of the clause.",
      "C": "An amendment proposed and ratified under Article V that changes the governing constitutional text.",
      "D": "An executive order instructing federal judges to apply a different reading in all future cases."
    },
    "answer": "C",
    "explanation": "Article V is the route for overriding a constitutional holding by changing the text, as happened after Chisholm and Pollock. An ordinary or supermajority statute cannot alter constitutional meaning, the Constitution provides no national referendum, and an executive order cannot direct how Article III courts decide cases.",
    "id": 10
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "Congress passes a statute giving the Supreme Court original jurisdiction over every dispute between a citizen and a federal agency; under Marbury, what result is most likely?",
    "options": {
      "A": "The statute is valid because Congress may add to any jurisdiction Article III does not expressly deny.",
      "B": "It fails because Congress cannot expand Article III's original jurisdiction.",
      "C": "The statute is valid if the President signs it and the Court consents to hearing the cases.",
      "D": "The statute is invalid because Congress lacks any power to affect the Court's jurisdiction."
    },
    "answer": "B",
    "explanation": "Marbury held that Article III's assignment of original jurisdiction cannot be enlarged by statute. Congress may not add to it merely because no clause expressly forbids, presidential signature and judicial consent cannot cure the conflict, and Congress does have significant authority over appellate and lower federal court jurisdiction.",
    "id": 11
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "A state high court holds that a state statute is consistent with the federal Constitution and argues that the Supreme Court cannot review that decision; which authority best answers it?",
    "options": {
      "A": "Barron v. Baltimore, which confirmed that state courts have the final word on federal rights.",
      "B": "Stuart v. Laird, which upheld Congress's repeal of the statute creating new circuit judgeships.",
      "C": "Hylton v. United States, which upheld a federal carriage tax against an apportionment challenge.",
      "D": "Martin v. Hunter's Lessee, which upheld review of state judgments."
    },
    "answer": "D",
    "explanation": "Martin held that the Supreme Court may review state court decisions on federal questions, because appellate jurisdiction follows the case and uniformity requires it. Barron concerned whether the Bill of Rights bound the states, Stuart concerned a repeal of judgeships, and Hylton concerned a federal tax.",
    "id": 12
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "A governor announces that a Supreme Court decision applies only to the parties and that her state will not follow it in identical cases; which case most directly rejects that position?",
    "options": {
      "A": "Cooper v. Aaron, declaring the Court's constitutional exposition supreme and binding on state officials.",
      "B": "Fletcher v. Peck, holding that a state legislature could not revoke vested land titles by repeal.",
      "C": "Ashwander v. TVA, describing rules by which the Court avoids unnecessary constitutional decisions.",
      "D": "United States v. Salerno, setting out a demanding standard for facial challenges to statutes."
    },
    "answer": "A",
    "explanation": "Cooper held that state officials are bound by the Court's interpretation and may not nullify it through resistance. Fletcher addressed a particular state law under the Contracts Clause, Ashwander concerns avoidance doctrines, and Salerno concerns the standard for facial invalidation rather than who is bound.",
    "id": 13
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "A federal statute can fairly be read 2 ways, and one reading would raise a serious constitutional question; what should a court ordinarily do?",
    "options": {
      "A": "Choose the reading that raises the question so that the constitutional issue can be settled promptly.",
      "B": "Refer the statute to Congress and stay the case until legislators clarify which reading they intended.",
      "C": "Adopt the fairly possible reading that avoids the serious constitutional question.",
      "D": "Strike down the statute as vague because any statute admitting 2 readings denies fair notice."
    },
    "answer": "C",
    "explanation": "The avoidance canon directs courts to adopt a fairly possible interpretation that avoids serious constitutional doubts. Courts do not seek out constitutional questions, federal courts have no mechanism for referring statutes to Congress, and ordinary ambiguity does not make a statute unconstitutionally vague.",
    "id": 14
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "A plaintiff argues that a licensing law is void in every application although it was applied to her only once; outside the First Amendment, what must she generally show?",
    "options": {
      "A": "That the law's unconstitutional applications are numerous compared with any of its legitimate applications.",
      "B": "That the legislature acted with a motive she considers improper when it enacted the licensing scheme.",
      "C": "That at least one hypothetical application of the law would violate the Constitution in some way.",
      "D": "That no set of circumstances exists under which the challenged law could be validly applied."
    },
    "answer": "D",
    "explanation": "Salerno states the ordinary facial standard that no set of circumstances exists under which the law would be valid. Comparing unconstitutional and legitimate applications is the First Amendment overbreadth approach, legislative motive alone does not establish facial invalidity, and a single invalid hypothetical application is not enough.",
    "id": 15
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "A court finds one provision of a large regulatory statute unconstitutional, and the rest can operate independently; what is the usual result?",
    "options": {
      "A": "The entire statute falls because courts cannot determine which provisions Congress would have kept.",
      "B": "The court severs the invalid provision and leaves the remainder of the statute in force.",
      "C": "The court rewrites the invalid provision with language that it considers constitutionally sound.",
      "D": "The court postpones judgment until Congress amends the statute or repeals the provision itself."
    },
    "answer": "B",
    "explanation": "The presumption favors severability, keeping the remainder when it can function and Congress would likely want it to, as in Seila Law. The whole statute does not fall automatically, courts do not draft replacement language, and they do not suspend adjudication pending legislative action.",
    "id": 16
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "An agency claims courts must accept its reading of an ambiguous statute because the reading is reasonable; after 2024, what is the best response?",
    "options": {
      "A": "The court must defer because Chevron remains binding for every statute an agency administers.",
      "B": "The court must reject the reading because agencies have no role in statutory interpretation.",
      "C": "The court exercises independent judgment, though the agency's view may inform its analysis.",
      "D": "The court must certify the question to the relevant congressional committee for an authoritative answer."
    },
    "answer": "C",
    "explanation": "Loper Bright overruled Chevron and requires courts to decide questions of law independently, while allowing agency expertise to persuade and honoring express delegations. Chevron deference no longer applies, agency views are not irrelevant, and no certification procedure to Congress exists.",
    "id": 17
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "A district court declares a federal regulation unlawful and, in a suit by 3 named plaintiffs, enjoins its enforcement against everyone nationwide; what did Trump v. CASA indicate?",
    "options": {
      "A": "Relief likely may not extend beyond what complete relief to plaintiffs requires.",
      "B": "Article III categorically forbids any remedy that benefits persons who were not parties to the suit.",
      "C": "Universal injunctions are required whenever a court concludes that a federal policy is unlawful.",
      "D": "District courts may not enjoin federal officials and must confine relief to declarations."
    },
    "answer": "A",
    "explanation": "CASA held that universal injunctions likely exceed statutory equitable authority when broader than necessary to give complete relief to the plaintiffs. It did not decide the Article III question, it did not require universal relief, and it did not remove the power to enjoin officials.",
    "id": 18
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "A President vetoes a bill he believes violates free speech although the Court has upheld a similar law; which theory most directly supports him?",
    "options": {
      "A": "Judicial supremacy, which requires every official to adopt the Court's view in all official acts.",
      "B": "The clear mistake rule, which instructs judges to defer to legislative judgments of validity.",
      "C": "The severability doctrine, which keeps the valid portions of a statute after partial invalidation.",
      "D": "Departmentalism, which allows each branch to interpret the Constitution in exercising its own powers."
    },
    "answer": "D",
    "explanation": "Departmentalism supports a President acting on his own constitutional judgment in exercising the veto. Judicial supremacy would suggest deference to the Court's view, the clear mistake rule governs judicial deference to legislatures, and severability concerns the effect of a partial invalidation.",
    "id": 19
  },
  {
    "domain": "judicial_power",
    "chapter": 2,
    "question": "A state legislature says the Elections Clause gives it power over congressional maps free from state constitutional review; what did the Court decide in 2023?",
    "options": {
      "A": "State legislatures acting under the clause are immune from review by any state or federal court.",
      "B": "The clause does not exempt state legislatures from ordinary state judicial review of their election laws.",
      "C": "Congressional redistricting presents a political question that no state court may ever consider.",
      "D": "State courts may replace legislative judgments without any limit that federal courts could enforce."
    },
    "answer": "B",
    "explanation": "Moore v. Harper held that the Elections Clause does not insulate state legislatures from ordinary state constitutional review. Legislatures are not immune, the decision did not treat state court review as a political question, and the Court warned that federal courts may act if state courts transgress the ordinary bounds of judicial review.",
    "id": 20
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "Congress repeals the statute allowing appeals to the Supreme Court in a class of cases while one such appeal is pending; which precedent most supports dismissal?",
    "options": {
      "A": "Cohens v. Virginia, which upheld review of state criminal judgments involving federal defenses.",
      "B": "United States v. Klein, which rejected a statute prescribing the outcome of pending cases.",
      "C": "Plaut v. Spendthrift Farm, which barred Congress from reopening judgments that had become final.",
      "D": "Ex parte McCardle, which held that repeal removed the Court's jurisdiction over the pending appeal."
    },
    "answer": "D",
    "explanation": "McCardle dismissed a pending appeal after Congress repealed the statute authorizing it and declined to examine legislative motive. Cohens concerned review of state judgments, Klein addressed a law that dictated results and impaired a pardon, and Plaut concerned final judgments, not a pending appeal.",
    "id": 21
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "A statute directs federal courts to find that any claimant holding a presidential pardon was disloyal and to dismiss his suit; which defect is most apparent?",
    "options": {
      "A": "It enlarges the original jurisdiction of the Supreme Court beyond the categories listed in Article III.",
      "B": "It prescribes a rule of decision for cases and impairs the effect of the presidential pardon.",
      "C": "It violates the Suspension Clause by preventing a detained claimant from seeking release from custody.",
      "D": "It invades state sovereignty by commanding state judges to carry out a federal regulatory program."
    },
    "answer": "B",
    "explanation": "Klein invalidated a materially similar statute because it dictated a result in pending cases and intruded on the pardon power. The statute does not alter original jurisdiction, involves no detention or habeas petition, and does not command state officers.",
    "id": 22
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "Congress enacts a new liability standard that applies to a pending lawsuit, identified by docket number, and courts must still apply it to the facts; what result is likely?",
    "options": {
      "A": "Invalid, because legislation addressing an identified pending case is a judicial act.",
      "B": "Invalid, because Article III forbids Congress from changing any law during pending litigation.",
      "C": "Valid, because amending the governing law for pending cases differs from dictating findings.",
      "D": "Valid, because Congress may command courts to enter judgment for a party it prefers."
    },
    "answer": "C",
    "explanation": "Bank Markazi and Robertson permit Congress to amend the applicable law, even for identified litigation, while leaving courts to apply it. Targeting a pending case is not automatically judicial action, Congress may change law during litigation, and commanding judgment for a preferred party would raise the Klein problem.",
    "id": 23
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "After a judgment has become final, Congress passes a law requiring federal courts to reopen it under a longer limitations period; what result?",
    "options": {
      "A": "The law is unconstitutional because it requires courts to reopen final judgments.",
      "B": "The law is valid because Congress may adjust limitations periods at any time it chooses.",
      "C": "The law is valid if the reopening applies equally to plaintiffs and defendants alike.",
      "D": "The law is unconstitutional when the reopened case involves a claim for money damages."
    },
    "answer": "A",
    "explanation": "Plaut held that Article III prevents Congress from requiring courts to reopen final judgments, because that would exercise judicial power. Power over limitations periods does not reach final judgments, evenhandedness does not cure the defect, and the rule is not limited to damage claims.",
    "id": 24
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "Congress strips federal courts of habeas jurisdiction over aliens held at a military base under full United States control and offers a limited review procedure; what did Boumediene indicate?",
    "options": {
      "A": "The law is valid because aliens held outside sovereign territory have no access to the writ.",
      "B": "The law violates the Suspension Clause if the substitute procedure is not adequate and effective.",
      "C": "The law is valid because Congress has plenary power over the jurisdiction of lower federal courts.",
      "D": "The law violates Article III because Congress lacks power to remove any habeas jurisdiction."
    },
    "answer": "B",
    "explanation": "Boumediene held that the Suspension Clause reaches Guantanamo and that an inadequate substitute for habeas is an unconstitutional suspension. Formal sovereignty was not decisive, general jurisdiction power yields to the Clause, and Congress may modify habeas procedures when an adequate substitute exists.",
    "id": 25
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "A state high court rules for a defendant under both the federal and state constitutions, stating plainly that the state provision alone independently requires the result; may the Supreme Court review?",
    "options": {
      "A": "Yes, because any state judgment that discusses a federal issue is reviewable by certiorari.",
      "B": "Yes, because the Michigan v. Long presumption applies to all decisions that cite federal cases.",
      "C": "Yes, because state courts may not give rights broader than those the federal Constitution provides.",
      "D": "No, because an adequate and independent state ground supports the judgment."
    },
    "answer": "D",
    "explanation": "A clear statement that state law independently supports the result removes jurisdiction, because a federal ruling could not change the outcome. Merely discussing a federal issue does not create review, the Long presumption applies when independence is unclear, and states may provide broader protection.",
    "id": 26
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "An agency seeks civil penalties for alleged securities fraud in an in-house proceeding before an administrative judge; what did Jarkesy hold?",
    "options": {
      "A": "The Seventh Amendment gives the defendant a right to a jury trial in an Article III court.",
      "B": "Agency adjudication of securities penalties is valid because securities law creates public rights.",
      "C": "Article III forbids every form of agency adjudication of claims brought by the government.",
      "D": "The defendant may obtain a jury when Congress expressly provided one by statute."
    },
    "answer": "A",
    "explanation": "Jarkesy held that penalty actions for securities fraud are akin to common law suits, requiring a jury outside the public rights exception. The claim did not fit that exception, the Court did not end all agency adjudication, and the right comes from the Constitution rather than from statute.",
    "id": 27
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "A statute says no court may review a federal agency's employment decisions, and a fired employee raises a constitutional claim; how should a court read the statute?",
    "options": {
      "A": "As barring every claim, because Congress may eliminate any judicial forum without saying so.",
      "B": "As invalid in full, because Article III guarantees review of every decision by a federal agency.",
      "C": "As not barring the constitutional claim absent a clear statement of intent to do so.",
      "D": "As channeling the claim to the Supreme Court under its original jurisdiction for trial."
    },
    "answer": "C",
    "explanation": "Webster v. Doe requires a clear statement before a statute is read to deny a forum for a colorable constitutional claim. Silence does not eliminate review, Article III does not guarantee review of every agency decision, and the original docket cannot be expanded by statute.",
    "id": 28
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "A statute requires federal courts to accept a finding of liability that Congress announces for a particular pending dispute without changing any legal standard; what is the strongest objection?",
    "options": {
      "A": "It exceeds the Commerce Clause because litigation between private parties is not economic activity.",
      "B": "It dictates the outcome under existing law, which raises the separation of powers concern from Klein.",
      "C": "It violates the Tenth Amendment because every dispute between private parties belongs to the states.",
      "D": "It violates the Appointments Clause because Congress has named the officers who will decide cases."
    },
    "answer": "B",
    "explanation": "Telling courts who wins under unchanged law intrudes on the judicial power under Klein and the dissent's concerns in Bank Markazi. The commerce objection misses the separation of powers problem, private disputes may be federal matters, and no officer is appointed by the statute.",
    "id": 29
  },
  {
    "domain": "judicial_power",
    "chapter": 3,
    "question": "A prisoner seeks review of a court of appeals order denying authorization for a second motion, and a statute bars certiorari for state prisoners' applications; what did Bowe decide for federal prisoners?",
    "options": {
      "A": "The bar applies to them because the cross-reference incorporates every restriction by implication.",
      "B": "The bar is unconstitutional because Congress lacks any authority to limit certiorari review.",
      "C": "The bar does not apply because Congress did not clearly strip jurisdiction over their requests.",
      "D": "The bar applies when the Court has declined to hear an original habeas petition."
    },
    "answer": "C",
    "explanation": "Bowe held that the cross-reference in section 2255 does not clearly incorporate the certiorari bar, and Congress must speak clearly to remove that jurisdiction. The dissent's incorporation reading did not prevail, the Court did not strike down any statute, and no condition about original petitions was announced.",
    "id": 30
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "A man injured by a police technique sues for damages and an injunction, alleging no likelihood he will encounter it again; which result is most likely?",
    "options": {
      "A": "He may seek damages for the past injury, but he lacks standing to seek the injunction.",
      "B": "He may seek both forms of relief because a completed injury shows an ongoing future threat.",
      "C": "He lacks standing for both forms of relief because the incident ended before the suit was filed.",
      "D": "He may seek the injunction but not damages, since injunctions protect the general public."
    },
    "answer": "A",
    "explanation": "Lyons holds that standing is judged separately for each remedy, so a past injury supports damages but an injunction requires a real and immediate threat. A past wrong does not alone show future harm, completed injuries support damages, and public protection does not give him injunction standing.",
    "id": 31
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "A statute gives every citizen a right to sue for violations of a procedural rule, and a plaintiff alleges no harm beyond the violation; what result?",
    "options": {
      "A": "Standing exists because Congress may define any violation as an injury sufficient for Article III.",
      "B": "Standing exists if the plaintiff sincerely believes the government should follow the law.",
      "C": "Standing is lacking because a bare procedural violation, without concrete harm, is insufficient.",
      "D": "Standing is lacking because Congress may not authorize private suits against federal agencies."
    },
    "answer": "C",
    "explanation": "Spokeo and TransUnion require a concrete injury even when a statute grants a right to sue. Congress cannot define away the Article III minimum, sincere belief in compliance is a generalized grievance, and Congress may authorize private suits for plaintiffs who are concretely harmed.",
    "id": 32
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "A federal taxpayer challenges executive branch spending from a general appropriation that supported religious conferences, invoking the Establishment Clause; what is the likely result?",
    "options": {
      "A": "Standing exists under Flast because every Establishment Clause claim may be brought by any taxpayer.",
      "B": "Standing is lacking because the expenditure was an executive choice from general appropriations.",
      "C": "Standing exists because a taxpayer's share of the federal budget is large enough to be concrete.",
      "D": "Standing is lacking because the Establishment Clause cannot be enforced in federal court by anyone."
    },
    "answer": "B",
    "explanation": "Hein held that Flast does not reach discretionary executive spending from general appropriations. The Flast exception is narrow rather than universal, a taxpayer's share is too minute to be concrete, and plaintiffs with direct injuries may still bring Establishment Clause claims.",
    "id": 33
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "Environmental group members say they hope to visit a threatened habitat again someday but have made no plans; which requirement is most clearly unmet?",
    "options": {
      "A": "Redressability, because no court order can ever affect conduct occurring outside the United States.",
      "B": "Associational germaneness, because environmental groups may not litigate wildlife protection matters.",
      "C": "Zone of interests, because wildlife statutes protect animals rather than human observers.",
      "D": "Injury in fact, because indefinite future intentions do not show actual or imminent harm."
    },
    "answer": "D",
    "explanation": "Lujan held that some-day intentions do not establish imminent injury. Redress may be possible for conduct abroad in other circumstances, environmental advocacy is germane to such groups, and statutes can protect human interests in observing wildlife.",
    "id": 34
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "A political committee intends to publish claims that a statute arguably forbids, and officials have previously pursued complaints under it; may the committee sue before being charged?",
    "options": {
      "A": "No, because a person must first violate the law and face prosecution before challenging it.",
      "B": "Yes, if it shows protected conduct, proscription, and a credible enforcement threat.",
      "C": "Yes, because any person who dislikes a criminal statute has standing to challenge it.",
      "D": "No, because pre-enforcement claims are political questions committed to the legislature."
    },
    "answer": "B",
    "explanation": "Susan B. Anthony List allows pre-enforcement review on a showing of intended conduct arguably protected, arguably proscribed, and a credible threat. Waiting for prosecution is not required, mere dislike is no injury, and such claims are not political questions.",
    "id": 35
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "A trade association sues to enjoin a rule that injures several members' businesses, seeking only declaratory and injunctive relief; which showing completes associational standing?",
    "options": {
      "A": "Members have standing, interests are germane, and individuals need not participate.",
      "B": "The association has more members than any other group that might be affected by the rule.",
      "C": "Every member of the association must personally join the suit and prove a distinct loss.",
      "D": "The association must show that its own revenues fell because of the challenged federal rule."
    },
    "answer": "A",
    "explanation": "Hunt requires member standing, germaneness, and no need for individual participation, which injunctive relief usually satisfies. Size of membership is irrelevant, joinder of every member is not required, and associational standing rests on members' injuries rather than the association's own losses.",
    "id": 36
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "A consumer's file contains a false alert that was never sent to anyone outside the company, and he seeks damages for the inaccuracy; what did TransUnion indicate?",
    "options": {
      "A": "He has standing because any inaccurate record is a concrete injury regardless of disclosure.",
      "B": "He has standing because Congress created a private right of action for consumers.",
      "C": "He lacks standing because credit reporting disputes fall outside the reach of Article III.",
      "D": "He likely lacks standing because an undisclosed error caused him no concrete harm on that claim."
    },
    "answer": "D",
    "explanation": "TransUnion held that class members whose misleading files were not disseminated lacked standing for that claim. Inaccuracy alone is not enough, a statutory cause of action does not replace concrete harm, and disseminated false reports can support standing.",
    "id": 37
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "A physician who performs a procedure challenges a law restricting it, raising the rights of patients who face practical barriers to suing; which doctrine is implicated?",
    "options": {
      "A": "Taxpayer standing, which lets those who pay taxes contest spending that affects patient care.",
      "B": "Legislative standing, which lets officials defend rights the legislature meant to protect.",
      "C": "Third party standing, which lets a close relationship support assertion of another's rights.",
      "D": "Zone of interests, which forbids any plaintiff from raising a right that belongs to someone else."
    },
    "answer": "C",
    "explanation": "Singleton allowed physicians to assert patients' rights where a close relationship and a hindrance existed. Taxpayer and legislative standing concern other kinds of interests, and the zone of interests test concerns whether a statute covers the plaintiff's interest rather than barring third party claims.",
    "id": 38
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "After a college repeals a speech rule, a former student who was silenced under it seeks only nominal damages; what result under Uzuegbunam?",
    "options": {
      "A": "The claim is moot because a repealed policy cannot support any continuing case or claim.",
      "B": "He has standing because nominal damages can redress a completed violation of his rights.",
      "C": "He lacks standing because nominal damages are too small to satisfy redressability.",
      "D": "He has standing if he also proves that the college intends to reinstate the rule."
    },
    "answer": "B",
    "explanation": "Uzuegbunam held that nominal damages redress a past violation of a right even without other harm. Repeal does not erase a completed injury, small size does not defeat redress, and reinstatement need not be shown for a damages claim.",
    "id": 39
  },
  {
    "domain": "judicial_power",
    "chapter": 4,
    "question": "A group of legislators who lost a vote on a bill challenges the law's effect on congressional power without authorization from their chamber; what is the likely result?",
    "options": {
      "A": "They have standing because every legislator is injured when a law affects institutional power.",
      "B": "They have standing because legislators may sue to enforce any provision of the Constitution.",
      "C": "They lack standing if the challenged law was enacted by a unanimous vote of both houses.",
      "D": "They likely lack standing because institutional injury is abstract and shared."
    },
    "answer": "D",
    "explanation": "Raines rejected standing for individual members claiming dilution of institutional power without authorization. Membership alone does not create injury, legislators have no special license to enforce the Constitution, and the vote margin is not the controlling factor.",
    "id": 40
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "A company challenges a rule requiring new labels, the rule is final, the question is legal, and it must spend heavily or face penalties; what result?",
    "options": {
      "A": "The claim is unripe because no penalty has yet been imposed against the company.",
      "B": "The claim is moot because the company has not yet decided whether to comply.",
      "C": "The claim is ripe because the issues are fit for decision and delay causes hardship.",
      "D": "The claim is a political question because agencies enforce rules under executive discretion."
    },
    "answer": "C",
    "explanation": "Abbott Laboratories found such a pre-enforcement challenge ripe given a purely legal issue and an immediate dilemma. Waiting for a penalty is not required, indecision about compliance does not moot a dispute, and agency rulemaking does not create a political question.",
    "id": 41
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "A state asks a court to declare that a federal law will not apply to a penalty it might someday impose on a school district; what is the best result?",
    "options": {
      "A": "The court should decide, because a state has a sovereign interest in the meaning of federal law.",
      "B": "The court should decide, because declaratory judgments do not require any present controversy.",
      "C": "The court should dismiss as moot, because no district has been penalized during the litigation.",
      "D": "The court should dismiss as unripe, because the claim depends on contingent future events."
    },
    "answer": "D",
    "explanation": "Texas v. United States held that a claim resting on a possible future sanction was not ripe. A sovereign interest does not remove the need for a concrete controversy, declaratory judgments require one, and mootness concerns disputes that once existed and ended.",
    "id": 42
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "A student challenges a law school admissions rule, is admitted by court order, and will graduate no matter how the case ends; what result?",
    "options": {
      "A": "The case is moot because the decision could no longer affect his legal interests.",
      "B": "The case is live because other applicants remain subject to the same admissions policy today.",
      "C": "The case is live because every appeal preserves a public interest in admissions rules.",
      "D": "The case is unripe because the school has not yet decided whether to keep its policy."
    },
    "answer": "A",
    "explanation": "DeFunis held that a student certain to graduate had no stake left in the outcome. Effects on others do not preserve an individual suit without a certified class, general public interest does not supply jurisdiction, and ripeness concerns premature disputes rather than ended ones.",
    "id": 43
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "A city repeals a challenged permit rule during litigation, but officials state they may reinstate it once the lawsuit ends; what result is most likely?",
    "options": {
      "A": "The case is moot because a repealed law cannot support any further judicial action.",
      "B": "The case is not moot unless the city shows the conduct cannot reasonably be expected to recur.",
      "C": "The case is not moot because legislative repeal is irrelevant to mootness analysis in such suits.",
      "D": "The case is moot if the plaintiff failed to seek damages in the original complaint."
    },
    "answer": "B",
    "explanation": "Voluntary cessation requires the defendant to show the behavior cannot reasonably be expected to recur, and a stated intention to reinstate defeats that showing. Repeal does not automatically moot, it is highly relevant, and omitting damages does not settle the voluntary cessation question.",
    "id": 44
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "A pregnant plaintiff challenges a short term rule that will expire before appeal, and she may face it in a later pregnancy; which exception applies?",
    "options": {
      "A": "Voluntary cessation, because the government stopped enforcing the rule soon after the lawsuit began.",
      "B": "Class action continuation, because a single plaintiff may represent others without certification.",
      "C": "Political question, because matters affecting pregnancy are committed to the legislature.",
      "D": "Capable of repetition yet evading review, given short duration and a reasonable chance of recurrence."
    },
    "answer": "D",
    "explanation": "The exception fits an action too brief to litigate that the same party may face again. No voluntary change by the government occurred, representing others requires certification, and regulation of pregnancy does not make the question political.",
    "id": 45
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "A federal judge convicted at trial and removed by impeachment argues that the Senate's committee procedure violated the trial clause; what result under Nixon v. United States?",
    "options": {
      "A": "The court decides the merits, because due process guarantees apply to every federal proceeding.",
      "B": "The court decides the merits, because impeachment is a judicial proceeding under Article III.",
      "C": "The claim is nonjusticiable, because the Senate has sole power to try impeachments.",
      "D": "The claim is unripe until the judge has applied for reinstatement to the federal bench."
    },
    "answer": "C",
    "explanation": "Nixon held the Senate's sole power to try impeachments a textual commitment that also lacked manageable review standards. Due process rhetoric cannot override that commitment, impeachment is not an Article III proceeding, and no reinstatement application affects ripeness.",
    "id": 46
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "The House refuses to seat an elected member who satisfies age, citizenship, and residency requirements, citing misconduct; what did Powell v. McCormack hold?",
    "options": {
      "A": "The House has unreviewable discretion because each chamber judges its own members' qualifications.",
      "B": "The House may not add qualifications beyond those in the Constitution, and courts may say so.",
      "C": "The dispute is moot because a member cannot recover any salary for an excluded term.",
      "D": "The exclusion is valid if two thirds of the members present voted for the resolution."
    },
    "answer": "B",
    "explanation": "Powell held the textual commitment reaches only the listed qualifications, so courts could decide that exclusion was improper. The House discretion is not unlimited, a salary claim kept the case alive, and a supermajority for expulsion does not authorize excluding a qualified member.",
    "id": 47
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "Voters claim that a state's congressional map unconstitutionally favors one party, with no claim about race or population equality; how should a federal court respond?",
    "options": {
      "A": "Dismiss, because Rucho held partisan gerrymandering claims to be political questions.",
      "B": "Grant relief whenever one party receives noticeably more seats than its statewide vote share supports.",
      "C": "Apply strict scrutiny because political affiliation is a suspect classification.",
      "D": "Certify the question to Congress, which alone may adjudicate any districting dispute."
    },
    "answer": "A",
    "explanation": "Rucho held federal courts lack manageable standards for partisan gerrymandering. Proportionality is not constitutionally required, party affiliation is not a suspect class for this purpose, and no certification procedure sends disputes to Congress for decision.",
    "id": 48
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "A citizen born abroad challenges the executive's refusal to follow a statute about the birthplace printed on his passport; what did Zivotofsky v. Clinton hold?",
    "options": {
      "A": "Passport questions are political because every foreign affairs issue belongs to the President.",
      "B": "The claim is unripe because the statute may later be repealed by Congress.",
      "C": "Courts may decide the statute's constitutionality, a familiar judicial task, despite foreign affairs overtones.",
      "D": "The claim is moot because the government may print any birthplace at its discretion."
    },
    "answer": "C",
    "explanation": "Zivotofsky held the question was statutory and constitutional interpretation that courts may perform. Foreign affairs context does not make every issue political, the possibility of repeal does not make a current claim unripe, and discretion cannot defeat a statutory claim at the threshold.",
    "id": 49
  },
  {
    "domain": "judicial_power",
    "chapter": 5,
    "question": "A defendant offers full payment to a named plaintiff in a class action, the plaintiff rejects the offer, and certification is pending; what result?",
    "options": {
      "A": "The case is moot because a full offer eliminates any remaining injury to the plaintiff.",
      "B": "The case is moot because the class has not yet been certified by the district court.",
      "C": "The case is unripe because the court has not determined the proper damage amount.",
      "D": "The case remains live because an unaccepted offer does not moot the claim."
    },
    "answer": "D",
    "explanation": "Campbell-Ewald held that an unaccepted settlement offer has no binding effect and leaves the claim live. An offer does not remove the injury, the pending certification does not make the rejected offer mooting, and uncertainty over damages does not make an existing claim premature.",
    "id": 50
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A citizen sues her own state in federal court for past overtime pay under a federal statute enacted under the commerce power; what is the likely result?",
    "options": {
      "A": "The suit proceeds because the Eleventh Amendment text mentions citizens of other states.",
      "B": "The suit is barred, because Congress may not abrogate state immunity under its Article I powers.",
      "C": "The suit proceeds because every federal question lies outside the reach of sovereign immunity.",
      "D": "The suit is barred unless the state has adopted the federal overtime rule by statute."
    },
    "answer": "B",
    "explanation": "Hans extends immunity to a state's own citizens and Seminole Tribe bars Article I abrogation. The narrow text does not limit the doctrine, federal question jurisdiction does not defeat immunity, and adopting the rule into state law is not a waiver of immunity in federal court.",
    "id": 51
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A plaintiff seeks an order requiring a state official to stop an ongoing violation of federal law going forward; which doctrine permits the suit?",
    "options": {
      "A": "Ex parte Young, allowing prospective relief against a state officer for a continuing federal violation.",
      "B": "Pennhurst, allowing federal courts to direct state officials to comply with state law obligations.",
      "C": "Edelman v. Jordan, allowing retroactive payments from the state treasury to past beneficiaries.",
      "D": "Alden v. Maine, allowing private suits against nonconsenting states in their own courts for federal claims."
    },
    "answer": "A",
    "explanation": "Young permits prospective injunctive relief against officers violating federal law. Pennhurst bars federal orders based on state law, Edelman forbids retroactive awards from the treasury, and Alden held that states need not consent to private suits in their own courts.",
    "id": 52
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A federal statute clearly subjects states to damage suits for age discrimination by employers, but age classifications receive rational basis review; what result under Kimel?",
    "options": {
      "A": "Abrogation is valid because Congress stated its intent to subject states to suit with unmistakable clarity.",
      "B": "Abrogation is valid because the commerce power reaches employment throughout the economy.",
      "C": "Abrogation is invalid because the Fourteenth Amendment gives Congress no enforcement power.",
      "D": "Abrogation is invalid because the remedy lacks congruence and proportionality to violations."
    },
    "answer": "D",
    "explanation": "Kimel held that the age statute prohibits far more than the Fourteenth Amendment does without a showing of widespread violations. Clear language alone does not suffice, the commerce power cannot abrogate immunity, and Congress does have enforcement power under Section 5.",
    "id": 53
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A state removes to federal court a suit that was filed against it in state court; what did Lapides indicate about its immunity?",
    "options": {
      "A": "It retains immunity because waiver requires a written statute naming the federal courts.",
      "B": "It retains immunity because the plaintiff chose the original state court forum.",
      "C": "It waives immunity to the extent it voluntarily invokes federal court jurisdiction.",
      "D": "It waives immunity for all claims in any future lawsuit brought against the state."
    },
    "answer": "C",
    "explanation": "Lapides held that a state's removal is a voluntary invocation of federal jurisdiction that waives immunity for that proceeding. A written statute is not the only route, the plaintiff's original choice does not control, and waiver does not extend to unrelated future suits.",
    "id": 54
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A state criminal prosecution is pending, and the defendant asks a federal court to enjoin it on First Amendment grounds, alleging no bad faith; what should happen?",
    "options": {
      "A": "The federal court should abstain under Younger and leave the defense to the state court.",
      "B": "The federal court should decide because First Amendment claims are exempt from abstention.",
      "C": "The federal court should certify the First Amendment question to the state legislature.",
      "D": "The federal court should abstain when the state law at issue is uncertain in meaning."
    },
    "answer": "A",
    "explanation": "Younger requires abstention from enjoining a pending prosecution absent bad faith, harassment, or other extraordinary circumstances. No category exempts speech claims, certification goes to a state court on state law, and uncertainty of state law relates to Pullman rather than Younger.",
    "id": 55
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "An unclear state statute might, if construed narrowly by state courts, eliminate a federal constitutional challenge; which abstention fits?",
    "options": {
      "A": "Burford, which protects complex state regulatory systems from disruptive and premature federal review.",
      "B": "Pullman, which allows a federal court to stay while state courts resolve the unsettled state question.",
      "C": "Colorado River, which applies whenever a state case on any related issue is pending.",
      "D": "Rooker-Feldman, which prevents federal courts from hearing questions of state law."
    },
    "answer": "B",
    "explanation": "Pullman abstention applies when unclear state law could avoid or reshape a federal constitutional question. Burford concerns complex regulatory schemes, Colorado River requires exceptional circumstances rather than any related case, and Rooker-Feldman concerns review of state judgments.",
    "id": 56
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A telecommunications firm challenges a state commission order in federal court while a parallel state civil appeal is pending; what did Sprint v. Jacobs hold about Younger?",
    "options": {
      "A": "It applies whenever a state court is reviewing the very same order that is being challenged.",
      "B": "It applies whenever the state has an important interest in regulating the industry.",
      "C": "It does not reach ordinary parallel civil proceedings outside the 3 recognized categories.",
      "D": "It does not apply to civil matters, because Younger governs criminal cases and nothing else."
    },
    "answer": "C",
    "explanation": "Sprint limited Younger to criminal prosecutions, certain civil enforcement proceedings, and proceedings involving orders central to judicial function. A parallel state review or strong state interest is not enough, and Younger does extend to some civil proceedings.",
    "id": 57
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A losing state court litigant asks a federal district court to overturn that state judgment as unconstitutional; which doctrine most directly applies?",
    "options": {
      "A": "Pullman, because the case turns on uncertain questions of state statutory meaning.",
      "B": "Sovereign immunity, because every state judgment is an act of the state that cannot be sued.",
      "C": "Younger, because the state case has ended and no proceeding remains pending anywhere.",
      "D": "Rooker-Feldman, because only the Supreme Court may review state court judgments on appeal."
    },
    "answer": "D",
    "explanation": "Rooker-Feldman bars lower federal courts from reviewing and rejecting state judgments, as Exxon Mobil described. Pullman concerns unclear state law, sovereign immunity does not itself govern review of judgments, and Younger applies to pending proceedings rather than finished ones.",
    "id": 58
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A plaintiff sues a state police officer personally for damages from an unlawful search; which statement about sovereign immunity is correct?",
    "options": {
      "A": "It does not bar the personal capacity claim, though qualified immunity may apply.",
      "B": "It bars the claim because the officer acted while performing official state duties.",
      "C": "It bars the claim unless the state has consented to pay any judgment from its treasury.",
      "D": "It bars the claim because damages claims are reserved for suits against local governments."
    },
    "answer": "A",
    "explanation": "A personal capacity suit seeks money from the officer, so it is not a suit against the state, although qualified immunity may apply. Official duty does not turn it into a state suit, indemnification does not matter, and damage claims can reach individual officers.",
    "id": 59
  },
  {
    "domain": "judicial_power",
    "chapter": 6,
    "question": "A county school district is sued in federal court for violating a federal statute, and it claims sovereign immunity; what result?",
    "options": {
      "A": "It prevails because every public entity created by a state shares the state's immunity.",
      "B": "It likely fails because local governments and districts generally are not arms of the state.",
      "C": "It prevails because school districts carry out an educational function assigned to state governments.",
      "D": "It prevails unless the district's officials acted outside the scope of their authority."
    },
    "answer": "B",
    "explanation": "Mount Healthy and Lincoln County hold that local entities ordinarily lack the state's immunity. Creation by the state is not enough, the performance of educational functions alone does not make an arm of the state, and officials' scope of authority is irrelevant to whether the district shares immunity.",
    "id": 60
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "Congress enacts a statute banning all cosmetic surgery within any state, citing only a general interest in national health; which best states the threshold problem?",
    "options": {
      "A": "The statute violates the Ex Post Facto Clause because it forbids conduct that was previously lawful everywhere.",
      "B": "The statute fails unless it connects to an enumerated power, since Congress holds no general police power.",
      "C": "The statute is valid because national health is an end Congress may pursue by rational means.",
      "D": "The statute is invalid because the Tenth Amendment reserves every subject touching health exclusively to states."
    },
    "answer": "B",
    "explanation": "Congress may act only under a listed power, so the first inquiry is which grant supports the ban. The statute operates prospectively, so no ex post facto problem exists. A health interest alone is a police power justification that Congress does not hold, and the rational means test attaches only to an enumerated end. Health is not reserved exclusively to states, because Congress regulates health matters through commerce and spending powers.",
    "id": 61
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "In McCulloch, Maryland argued the Necessary and Proper Clause allowed only indispensable means; which response did Marshall give?",
    "options": {
      "A": "The word necessary is surplus, so Congress may choose any means it prefers without judicial inquiry.",
      "B": "The clause limits Congress to indispensable means when a federal law preempts state taxation.",
      "C": "The clause permits means that are convenient and plainly adapted to a legitimate enumerated end.",
      "D": "The bank power was expressly granted through the power to coin money, so the clause was irrelevant."
    },
    "answer": "C",
    "explanation": "Marshall read necessary to include useful and appropriate means, noting that Article I, Section 10 uses the stronger phrase absolutely necessary and that the clause sits among the powers. He did not treat the word as surplus, since he warned against pretextual uses. Nothing in the opinion ties a strict reading to preemption. The bank was not expressly granted through coinage, which is why Marshall had to address implied powers.",
    "id": 62
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "Congress authorizes civil commitment of a federal prisoner found dangerous from mental illness before release; which framework best supports the law?",
    "options": {
      "A": "The power rests on the Comstock factors, which consider history, federal interests, state accommodation and attenuation.",
      "B": "The power rests on the Spending Clause, because the prisoner was housed with appropriated federal funds.",
      "C": "The power fails because protecting the public from dangerous people is a state police function.",
      "D": "The power rests on the Property Clause because federal prisoners are effectively federal property."
    },
    "answer": "A",
    "explanation": "Comstock upheld this kind of law through a chain from enumerated powers to criminal punishment to custodial care, weighing five considerations. Past appropriations do not themselves create authority over a person. The dissent in Comstock made the state function argument, but the majority rejected it given the federal custodial interest and state accommodation. People are not property under the Property Clause.",
    "id": 63
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "A federal law requires every adult to purchase a private gym membership as a means of regulating the health club market; how would NFIB most likely treat the Necessary and Proper defense?",
    "options": {
      "A": "The defense succeeds because any means rationally related to a market regulation is proper.",
      "B": "The defense succeeds because a mandate to buy services is necessary whenever the market is interstate.",
      "C": "The defense fails if the states have already adopted a similar membership requirement of their own.",
      "D": "The defense fails because compelling market entry is an independent power, not an incidental means."
    },
    "answer": "D",
    "explanation": "The Chief Justice reasoned that compelling people to engage in commerce is a great substantive power rather than a means derivative of the commerce power. Rational relationship alone does not suffice when the means is improper. An interstate market does not make compelled participation incidental. State adoption of similar rules has no bearing on federal authority.",
    "id": 64
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "Congress passes a law punishing bribery of officials in any city that receives substantial federal grants, even where no grant money is involved in the bribe; what is the best analysis?",
    "options": {
      "A": "The law fails because each prosecution must show that the bribe diverted identifiable federal funds.",
      "B": "The law is likely valid, because Congress may protect the integrity of programs its spending supports.",
      "C": "The law fails because bribery of local officials is reserved to state criminal law.",
      "D": "The law is valid if each affected state has consented to federal prosecution of its local officials."
    },
    "answer": "B",
    "explanation": "Sabri upheld such a statute without a proven link to specific federal dollars, treating it as necessary and proper to the spending power because money is fungible and corruption threatens funded programs. A tracing requirement was rejected there. Local bribery can be federally punished when tied to federal program integrity. State consent is not required for a valid exercise of federal power against individuals.",
    "id": 65
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "A federal statute orders county sheriffs to search records for gun buyers, defended as necessary to regulate interstate firearm sales; what is the strongest objection?",
    "options": {
      "A": "Regulating firearm sales is not commerce, so the clause cannot attach to any enumerated power.",
      "B": "The Second Amendment forbids all federal involvement in the sale of firearms to private buyers.",
      "C": "A law commandeering state officers is not a proper means of executing the commerce power.",
      "D": "County officers are federal officers when they act under a federal statute and need no consent."
    },
    "answer": "C",
    "explanation": "Printz held that requiring local officers to carry out a federal regulatory program violates state sovereignty and so is not proper. Firearm sales are commercial transactions that Congress may regulate. The Second Amendment does not bar all regulation of sales. Local officers do not become federal officers merely because a statute gives them duties, and that is the defect the Court identified.",
    "id": 66
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "Congress implements a treaty protecting a migratory species with a statute that reaches hunting on private land; which authority most directly supports it?",
    "options": {
      "A": "The Migratory Bird Treaty reasoning that a valid treaty supports legislation carrying it into execution.",
      "B": "The Property Clause, since wildlife found anywhere in the United States is federal property held in public trust.",
      "C": "The rule that treaty statutes may override any constitutional prohibition when diplomacy requires.",
      "D": "The foreign commerce power alone, because any species that crosses a border is an article of commerce."
    },
    "answer": "A",
    "explanation": "Missouri v. Holland upheld legislation implementing a migratory bird treaty under the clause and the treaty power. Wildlife on private land is not federal property merely because it moves. Treaties cannot override express constitutional prohibitions, as the plurality in Reid v. Covert recognized. Crossing a border does not by itself make a wild animal an article of foreign commerce.",
    "id": 67
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "A state argues the Tenth Amendment forbids Congress from exercising any power not expressly listed; what is the best response?",
    "options": {
      "A": "The state is right, since the Tenth Amendment reserves all powers not expressly delegated to Congress.",
      "B": "The state is wrong because the Tenth Amendment has no legal force in federal courts at all.",
      "C": "The state is right where Congress acts by regulation, but not where Congress acts through appropriations.",
      "D": "The state is wrong because the Constitution omits the word expressly and permits implied incidental powers."
    },
    "answer": "D",
    "explanation": "Marshall noted that the Articles of Confederation used the word expressly and the Tenth Amendment does not, so implied powers are allowed. The Amendment does not restrict Congress to express powers. The Amendment does have force, for example in anticommandeering cases, so it is not meaningless. No appropriations versus regulation distinction controls the point.",
    "id": 68
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "A rancher challenges a federal statute protecting wild horses on public lands within a state that wants them removed; which source best supports the law?",
    "options": {
      "A": "The commerce power, provided that each horse is shown to have crossed a state line before capture.",
      "B": "The Property Clause, which lets Congress make needful rules for lands belonging to the United States.",
      "C": "The Guarantee Clause, which lets Congress direct state agencies to protect wildlife within their borders.",
      "D": "The Militia Clause, because Congress may preserve federal land and its animals for later military use."
    },
    "answer": "B",
    "explanation": "Kleppe held that the Property Clause supports protection of wild horses on public lands even where state law conflicts. No individual border crossing is needed under that clause. The Guarantee Clause concerns republican government and does not authorize directing state agencies. The Militia Clause governs military organization and has no connection to wildlife management.",
    "id": 69
  },
  {
    "domain": "legislative_power",
    "chapter": 7,
    "question": "A federal law criminalizing possession of a chemical irritant is applied to a neighborhood quarrel; how did Bond v. United States approach a similar problem?",
    "options": {
      "A": "It struck down the Chemical Weapons Convention itself as beyond the treaty power of the President.",
      "B": "It held that treaty statutes receive no constitutional scrutiny once the Senate has given consent.",
      "C": "It overruled Missouri v. Holland and ruled that treaties cannot expand the legislative power of Congress.",
      "D": "It read the statute not to reach local assaults absent a clear statement intruding on state authority."
    },
    "answer": "D",
    "explanation": "The Court resolved Bond on statutory grounds, requiring clear language before displacing state criminal law. It did not invalidate the Convention. It did not hold that treaty legislation escapes scrutiny. It left Missouri v. Holland standing, so no overruling occurred, although some Justices would have reached broader questions.",
    "id": 70
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "A federal statute bans possession of a knife within 500 feet of any public library, with no findings and no interstate element; what is the likely result?",
    "options": {
      "A": "Valid, because libraries lend books that have moved across state lines in commerce.",
      "B": "Invalid, because the law regulates noneconomic conduct with no jurisdictional hook or larger regulatory scheme.",
      "C": "Valid, because criminal conduct in public places has an aggregate effect on the national economy.",
      "D": "Invalid, because Congress lacks authority to create federal crimes for conduct occurring within a single state."
    },
    "answer": "B",
    "explanation": "The statute mirrors Lopez: a criminal ban on noneconomic possession without a jurisdictional element, findings or a comprehensive scheme. The books argument would require piling inferences and would not limit the power. Morrison and Lopez refuse to aggregate noneconomic crime. Congress can punish intrastate conduct in some settings, such as Perez and Raich, so an absolute bar is wrong.",
    "id": 71
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "A farmer grows soybeans beyond a federal quota and feeds them to his own cattle; under Wickard, why may Congress reach this conduct?",
    "options": {
      "A": "The farmer's own consumption has a substantial effect on the national market by itself.",
      "B": "Agricultural activity of every kind is interstate commerce, including production that is not sold anywhere.",
      "C": "The aggregate effect of similar home consumption on the national market may be substantial.",
      "D": "Congress may regulate any crop whose growers have at some time accepted federal payments or loans."
    },
    "answer": "C",
    "explanation": "Wickard looks to the aggregate of all similarly situated producers, whose home use reduces demand in the market Congress regulates. The individual's own effect need not be substantial. The Court did not declare all agriculture to be commerce. Past federal payments have no bearing on the substantial effects analysis.",
    "id": 72
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "Congress requires all adults to buy a disability policy, citing effects of uninsured injuries on interstate commerce; what would the NFIB commerce analysis most likely conclude?",
    "options": {
      "A": "The mandate is beyond the commerce power because it compels inactive people to enter commerce.",
      "B": "The mandate is valid because uninsured people will eventually seek care in an interstate market.",
      "C": "The mandate is valid because the aggregate of nonpurchases has a substantial effect on premiums.",
      "D": "The mandate is invalid because disability insurance is not a product sold across state lines in this country."
    },
    "answer": "A",
    "explanation": "The Chief Justice reasoned that the power to regulate commerce presupposes activity and does not reach compelled purchase. Eventual participation in a market was offered by the government in NFIB and rejected. Aggregating inactivity would allow Congress to mandate anything. The interstate character of the insurance market does not answer the compulsion problem.",
    "id": 73
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "A statute forbids the sale of adulterated baby formula shipped in interstate commerce, as applied to a purely local grocer reselling it; which category best supports it?",
    "options": {
      "A": "The substantial effects category, after Congress compiles findings about each individual retail store.",
      "B": "The instrumentalities category, because a store that receives shipments is part of interstate transport.",
      "C": "None, because the grocer's own sale occurred inside one state and involved no shipment across a border.",
      "D": "The channels and things-in-commerce categories, since Congress may police goods moving across lines."
    },
    "answer": "D",
    "explanation": "Congress may protect the channels of commerce from harmful goods and regulate things that have moved in commerce, as in cases upholding shipment bans. Store by store findings are not required. A retail store is not an instrumentality of interstate transportation. A local resale of an interstate article does not place it beyond federal power.",
    "id": 74
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "Congress passes a civil remedy for victims of stalking, backed by detailed findings on lost productivity; under Morrison, what is the key problem?",
    "options": {
      "A": "The findings are invalid because Congress may not study the economic effects of crime.",
      "B": "Stalking is noneconomic conduct whose effects generally cannot be aggregated despite findings.",
      "C": "Civil remedies are unavailable under the commerce power, although Congress may impose criminal penalties.",
      "D": "The remedy fails because the Eleventh Amendment protects private stalkers from being sued in federal court."
    },
    "answer": "B",
    "explanation": "Morrison held that findings cannot by themselves support regulation of noneconomic violent conduct. Congress may certainly study effects, so the findings are not invalid. No rule bars civil remedies while permitting criminal penalties. The Eleventh Amendment protects states from certain suits, not private individuals.",
    "id": 75
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "A patient grows a small amount of a banned controlled drug for personal use as state law allows; how would Raich resolve a challenge to federal prohibition?",
    "options": {
      "A": "Congress loses because homegrown drugs that are not sold are noneconomic activity beyond federal reach.",
      "B": "Congress loses because state medical permission overrides federal regulation of conduct occurring locally within that state.",
      "C": "Congress wins because regulating the interstate drug market requires reaching local cultivation too.",
      "D": "Congress wins if the patient shipped seeds through the mail at least one time."
    },
    "answer": "C",
    "explanation": "Raich held Congress could rationally conclude that homegrown marijuana affects the interstate market it comprehensively regulates. The Court rejected the noneconomic characterization in that setting. State law permission cannot override a valid federal statute under the Supremacy Clause. No mailing or shipment of seeds was required.",
    "id": 76
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "A motel on a federal highway refuses rooms to travelers on the basis of race; which reasoning supports applying the public accommodations law to it?",
    "options": {
      "A": "Congress could rationally find that such discrimination burdens interstate travel and commerce.",
      "B": "Congress could rely on the Fourteenth Amendment alone because private motels are state actors.",
      "C": "Congress had to prove that each individual guest crossed a state line before checking into the motel.",
      "D": "Congress may regulate any moral wrong once it declares that the wrong is national."
    },
    "answer": "A",
    "explanation": "Heart of Atlanta Motel upheld Title II on a rational basis that discrimination deterred interstate travel. Private motels are not state actors, and the Fourteenth Amendment path was limited by the Civil Rights Cases. No guest by guest proof was required. Moral concerns are not themselves a source of power.",
    "id": 77
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "Which statute is most clearly valid without any substantial effects analysis?",
    "options": {
      "A": "A ban on possessing a toy weapon within a half mile of a school.",
      "B": "A requirement that every household buy a smoke detector from a private seller.",
      "C": "A penalty for domestic assaults occurring inside a single family home.",
      "D": "A rule setting safety standards for trucks used on interstate highways."
    },
    "answer": "D",
    "explanation": "Trucks used on interstate highways are instrumentalities of interstate commerce, so Congress may protect them directly. The toy weapon ban resembles Lopez and needs a commerce link. The smoke detector mandate compels purchases, raising the NFIB problem. A home assault is noneconomic violence that Morrison would not let Congress aggregate.",
    "id": 78
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "A federal law punishes arson of a building used in any activity affecting interstate commerce, and is applied to an unrented private family home; what did Jones v. United States do with a similar application?",
    "options": {
      "A": "It struck down the entire arson statute as beyond the commerce power under Lopez.",
      "B": "It upheld application to any home because natural gas reaching it travels interstate.",
      "C": "It read the statute not to reach such a private home, thereby avoiding a serious constitutional question.",
      "D": "It held that arson of any building is economic activity that Congress may aggregate across the nation."
    },
    "answer": "C",
    "explanation": "Jones construed the words used in an activity affecting commerce to require active employment for commercial purposes, which an owner occupied home lacked. The statute was not struck down. The Court rejected the theory that receiving gas or mortgage money sufficed. The Court did not hold that arson is inherently economic.",
    "id": 79
  },
  {
    "domain": "legislative_power",
    "chapter": 8,
    "question": "A court is deciding whether an intrastate, noneconomic activity may be reached; which fact would most strengthen the federal government's position?",
    "options": {
      "A": "Congress passed the statute with wide bipartisan support after a long and highly visible public campaign.",
      "B": "Regulating the activity is essential to a comprehensive scheme regulating an interstate market.",
      "C": "The activity is traditionally governed by states and has not been federal before.",
      "D": "Congress stated that the activity is morally offensive to most people in the nation."
    },
    "answer": "B",
    "explanation": "Raich and its reasoning allow reaching local activity, even noneconomic in some accounts, where leaving it out would undercut a larger market regulation. Popular support does not expand a power. A tradition of state regulation weighs against federal authority. Moral disapproval is not a commerce link.",
    "id": 80
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "Congress imposes a heavy excise on sales of certain flavored tobacco, stating its aim is to reduce use; which best states the constitutional analysis?",
    "options": {
      "A": "It is invalid because any tax with a regulatory purpose is a penalty beyond the taxing power.",
      "B": "It is likely valid because a tax may discourage conduct if it operates as a revenue measure.",
      "C": "It is invalid because power to impose retail excise taxes belongs to the states.",
      "D": "It is valid only if Congress could also ban the product under its commerce power."
    },
    "answer": "B",
    "explanation": "Since Sonzinsky and Kahriger, courts generally ignore regulatory motive when a measure functions as a tax. A regulatory purpose alone does not convert a tax into a penalty. Congress plainly may impose excises. The taxing power is independent of the commerce power, so the ability to ban the product is not required.",
    "id": 81
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "A statute requires a payment from people who fail to install a solar panel, collected on tax returns with no criminal sanction and modest in amount; how would NFIB most likely analyze it?",
    "options": {
      "A": "As an invalid mandate, because the taxing power does not reach a person's decision to stay inactive.",
      "B": "As a valid tax only if Congress expressly labeled it a tax in the statute.",
      "C": "As a fine that must be sustained under the commerce power or fail.",
      "D": "As a tax under functional analysis, since it leaves a choice and raises revenue."
    },
    "answer": "D",
    "explanation": "NFIB looked to function: collection by the revenue service, modest amount, no criminal sanction and a genuine choice. It upheld a tax triggered by not buying insurance, so taxing inaction is not barred. The statute's label did not control the constitutional question. A payment structured this way need not rest on commerce.",
    "id": 82
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "Congress offers states new grants for rural broadband if they adopt clear pole access rules; a state claims coercion; what is the strongest response?",
    "options": {
      "A": "Coercion is shown because any condition on money pressures a state to change its law.",
      "B": "Coercion is shown because broadband policy is a traditional area of state authority.",
      "C": "New money for a new purpose that a state may decline is unlikely to be coercive.",
      "D": "Coercion is irrelevant because the courts lack power to review spending conditions."
    },
    "answer": "C",
    "explanation": "Coercion doctrine focuses on size, existing reliance and surprise; declining new funds leaves a state as it was. Mere pressure is permissible under Dole. A traditional area of state authority does not defeat a spending condition. Courts do review coercion, as NFIB shows.",
    "id": 83
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "A federal agency adds a condition to a long standing grant, not found in the statute, and a city challenges it; which issue is most likely decisive first?",
    "options": {
      "A": "Whether Congress itself authorized the condition, with clear and unambiguous terms, in the funding statute.",
      "B": "Whether the mayor of the city personally approved acceptance of the money received in the prior year.",
      "C": "Whether the general welfare language forbids any conditions on grants to cities.",
      "D": "Whether the Tenth Amendment bars federal money from reaching local governments at all."
    },
    "answer": "A",
    "explanation": "Conditions on federal money must come from Congress and be unambiguous, so an agency cannot add one without authority. A mayor's personal approval is not the test. The general welfare language supports conditional grants. No rule bars federal grants to local governments.",
    "id": 84
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "A recipient of federal health funds is sued under a spending statute for emotional distress damages not mentioned in the text; what is the likely outcome under Cummings?",
    "options": {
      "A": "Damages are available because intentional discrimination permits a court to award the traditional remedies.",
      "B": "Damages are available if the recipient is a private rather than a public entity.",
      "C": "Damages are unavailable because spending statutes do not permit private lawsuits of any kind against recipients.",
      "D": "Damages are unavailable because recipients lacked clear notice that they accepted such liability."
    },
    "answer": "D",
    "explanation": "Cummings relied on the contract analogy and held that emotional distress damages are not available. Intentional discrimination alone does not expand the remedy beyond what recipients would expect. No public or private distinction drove the holding. Some private suits are permitted, so a total bar is wrong.",
    "id": 85
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "A President relying on an emergency statute authorizing regulation of importation imposes a 25 percent duty on all imports; after Learning Resources, what is the best analysis?",
    "options": {
      "A": "The duty is valid because the power to regulate importation includes the power to tax imported goods.",
      "B": "The duty exceeds that statute because authority to impose tariffs must be granted clearly by Congress.",
      "C": "The duty is valid because foreign affairs are exclusively assigned to the President.",
      "D": "The duty is invalid because Congress lacks authority to delegate tariff power to the executive branch."
    },
    "answer": "B",
    "explanation": "The Court held the emergency statute does not authorize tariffs, noting that regulating does not ordinarily include taxing and that Congress grants tariff power explicitly. The Constitution gives Congress the duty power, so foreign affairs does not supply it. Congress may delegate tariff authority through clear statutes, and many remain.",
    "id": 86
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "Congress authorizes a veteran to sue a state employer for reemployment violations in state court; which reasoning supports the authorization?",
    "options": {
      "A": "The Spending Clause abrogates state immunity when a state employs veterans who serve in the reserves.",
      "B": "The commerce power permits Congress to subject any state to damages suits brought by its own employees.",
      "C": "States agreed in the plan of the Convention to yield to national military power.",
      "D": "The Eleventh Amendment has no application to any suit brought in state court."
    },
    "answer": "C",
    "explanation": "Torres held that the war powers carry a structural waiver of state immunity agreed to at the founding. Spending alone does not abrogate immunity. Article I commerce power does not permit such abrogation under Seminole Tribe and Alden. Immunity applies in state courts too, as Alden held.",
    "id": 87
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "After a war ends, Congress extends price controls on housing shortages caused by the war; under Woods, which conclusion is best?",
    "options": {
      "A": "The controls may rest on the war power, which reaches conditions war produced.",
      "B": "The controls fail because the war power ends the moment hostilities formally cease.",
      "C": "The controls fail because housing is a matter reserved exclusively to the states.",
      "D": "The controls are valid only if the President personally orders each price ceiling by proclamation."
    },
    "answer": "A",
    "explanation": "Woods held the war power includes remedying conditions caused by war, though not without limit. The power does not terminate at the armistice. Housing may be regulated when the war power supports it. No presidential order for each ceiling is required.",
    "id": 88
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "Congress levies a fee on every container leaving a port for export, set by value and bearing no relation to services; which clause most directly defeats it?",
    "options": {
      "A": "The Uniformity Clause, because exporting states are treated differently from importing states.",
      "B": "The Export Clause, because it is a tax on exports rather than a fair user fee.",
      "C": "The Direct Tax Clause, because a fee on containers must be apportioned by population.",
      "D": "The Origination Clause, because all revenue measures must begin in the Senate."
    },
    "answer": "B",
    "explanation": "United States Shoe struck down a similar ad valorem harbor charge on exports because it was not a fair approximation of services. The problem is the Export Clause rather than uniformity. An excise on goods is not a direct tax. Revenue bills originate in the House, not the Senate.",
    "id": 89
  },
  {
    "domain": "legislative_power",
    "chapter": 9,
    "question": "Congress funds highways on condition that states raise the drinking age; which factor from Dole matters least to validity?",
    "options": {
      "A": "Whether the condition is stated unambiguously so states can choose knowingly.",
      "B": "Whether the condition relates to a federal interest in the funded program.",
      "C": "Whether the spending itself serves the general welfare of the nation.",
      "D": "Whether Congress could directly command states to set that drinking age."
    },
    "answer": "D",
    "explanation": "The spending power may achieve goals Congress could not command directly, so direct command authority is not part of the test. Clear notice, relatedness and general welfare are all elements the Court recited in Dole, along with the independent bar and coercion limits.",
    "id": 90
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "Congress passes a law forbidding private landlords from refusing to rent because of race, citing only the Thirteenth Amendment; what is the best analysis?",
    "options": {
      "A": "The law fails because the Thirteenth Amendment reaches state laws that authorize slavery, not private choices.",
      "B": "The law is likely valid as a rational measure against the badges and incidents of slavery.",
      "C": "The law fails unless Congress shows congruence and proportionality to state violations.",
      "D": "The law is valid only if the commerce power also independently supports it."
    },
    "answer": "B",
    "explanation": "Jones v. Alfred H. Mayer upheld a ban on private racial refusals to sell or rent under Section 2 of the Thirteenth Amendment. The amendment has no state action requirement. Congruence and proportionality is the Fourteenth Amendment test from Boerne. A second source of power is unnecessary when the Thirteenth Amendment suffices.",
    "id": 91
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "Congress forbids private employers from dismissing workers for political views and relies solely on Section 5; which objection is strongest?",
    "options": {
      "A": "Section 5 cannot reach private employers because the Amendment restrains state action.",
      "B": "Section 5 applies to statutes protecting voting rights against racial discrimination and to no other subject.",
      "C": "Section 5 authorizes Congress to create any right it believes citizens should hold.",
      "D": "Section 5 fails because it authorizes suits against states but never permits new duties."
    },
    "answer": "A",
    "explanation": "The Civil Rights Cases and Morrison hold that Section 5 is aimed at state action, not private conduct. It is not limited to voting or race. Boerne rejected the view that Congress may create new rights. Section 5 permits preventive duties on states as well as suits against them.",
    "id": 92
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "Under City of Boerne, which statute is most likely to fail Section 5 review?",
    "options": {
      "A": "A ban on state literacy tests where a documented record shows racial exclusion.",
      "B": "A damages remedy against state officials who violate equal protection rights in a way courts recognize.",
      "C": "A narrow courthouse access rule responding to a record of excluded disabled litigants.",
      "D": "A nationwide strict scrutiny mandate for all state laws burdening religion without findings."
    },
    "answer": "D",
    "explanation": "Boerne struck down the sweeping religion statute because it lacked a pattern of violations and imposed a stricter standard than the Constitution requires. Literacy test bans with a record resemble the voting cases. Damages for actual violations are permitted, as United States v. Georgia shows. The courthouse rule resembles Tennessee v. Lane.",
    "id": 93
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "State employees seek damages from a state for age discrimination under a federal statute; what did Kimel conclude about abrogating immunity?",
    "options": {
      "A": "Immunity is abrogated because age discrimination receives intermediate scrutiny under equal protection.",
      "B": "Immunity is abrogated because the commerce power lets Congress override state immunity.",
      "C": "Immunity remains because the statute was not proportionate to unconstitutional state conduct.",
      "D": "Immunity remains because states cannot be sued for money by their own employees."
    },
    "answer": "C",
    "explanation": "Kimel held that age classifications receive rational basis review, and the statute prohibited far more than the Constitution forbids without a pattern of violations. Age does not receive intermediate scrutiny. The commerce power cannot abrogate immunity under Seminole Tribe. Some suits against states are permitted, for example under Hibbs and Fitzpatrick.",
    "id": 94
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "A state employee denied leave to care for a sick spouse sues for damages; which precedent best supports abrogation?",
    "options": {
      "A": "Coleman, which upheld damages under the self care provision of the leave statute.",
      "B": "Hibbs, which upheld family care leave as a remedy for sex based stereotyping.",
      "C": "Garrett, which upheld damages against states under the employment part of the disabilities law.",
      "D": "Florida Prepaid, which upheld damages whenever Congress finds any state wrongdoing."
    },
    "answer": "B",
    "explanation": "Hibbs upheld the family care provision as congruent and proportional to unconstitutional sex discrimination, which receives heightened scrutiny. Coleman rejected abrogation for self care leave. Garrett refused damages under Title I of the disabilities law. Florida Prepaid rejected abrogation for patent suits for lack of a pattern.",
    "id": 95
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "Congress passes a statute allowing damages against states for copyright infringement without documented unconstitutional conduct; what is the best prediction?",
    "options": {
      "A": "Valid because copyright is protected by the Constitution and therefore fundamental.",
      "B": "Valid because states waive immunity whenever they use any copyrighted material.",
      "C": "Invalid because Congress has no enforcement power concerning any intellectual property.",
      "D": "Invalid under Allen v. Cooper for lack of a proportionate response to violations."
    },
    "answer": "D",
    "explanation": "Allen held that the copyright abrogation statute was not congruent and proportional, following Florida Prepaid. Constitutional mention of copyright does not make infringement a fundamental right violation. Mere use is not a waiver. Congress could act under Section 5 if it identified a sufficient pattern of unconstitutional deprivations.",
    "id": 96
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "A covered county argues that the Voting Rights Act coverage formula based on decades old data is unconstitutional; what did Shelby County hold?",
    "options": {
      "A": "The formula was invalid because current burdens must be justified by current needs.",
      "B": "Preclearance is forever unconstitutional regardless of any formula Congress might adopt.",
      "C": "Section 2 of the Act was struck down because it applies to every state equally.",
      "D": "The formula was valid because Congress may rely on any historical record it chooses."
    },
    "answer": "A",
    "explanation": "Shelby County invalidated the Section 4 formula for failing to reflect current conditions and the equal sovereignty principle. It did not strike down preclearance as such. Section 2 was not invalidated. The Court rejected reliance on outdated data.",
    "id": 97
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "After Louisiana v. Callais, plaintiffs claim a state map dilutes minority votes under Section 2; which showing is now emphasized?",
    "options": {
      "A": "That the state failed to create the largest possible number of majority minority districts.",
      "B": "That any racial disparity in election results exists between the challenged districts.",
      "C": "That evidence supports a strong inference of present intentional discrimination.",
      "D": "That the state once practiced discrimination at some point during the last century."
    },
    "answer": "C",
    "explanation": "Callais refocused the totality inquiry on present day intentional discrimination and asked plaintiffs to separate race from party and honor legitimate state goals. A maximization standard was never required. A disparity alone is insufficient. Historical discrimination alone does not satisfy a present day focus.",
    "id": 98
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "A Colorado court removes a candidate for federal office from the ballot under Section 3 without any federal statute; what is the outcome under Trump v. Anderson?",
    "options": {
      "A": "The removal stands because states control the qualifications of candidates who seek federal office in their elections.",
      "B": "The removal fails because states cannot enforce Section 3 against federal candidates alone.",
      "C": "The removal stands because Section 3 is self executing in every state forum.",
      "D": "The removal fails because nineteenth century amnesty laws ended Section 3 for all later conduct."
    },
    "answer": "B",
    "explanation": "The Court held that responsibility for enforcing Section 3 against federal officeholders and candidates rests with Congress, not individual states. States do not control all federal qualifications. The Court did not treat the provision as enforceable by each state. The amnesty laws did not end Section 3 for later conduct, and the Court did not rely on them.",
    "id": 99
  },
  {
    "domain": "legislative_power",
    "chapter": 10,
    "question": "Which suit against a state is Congress most clearly able to authorize under Section 5?",
    "options": {
      "A": "A suit for any conduct that a committee report describes as unfair.",
      "B": "A suit for violations of a commerce statute unconnected to constitutional rights.",
      "C": "A suit for conduct that a state law permits but federal policy disfavors.",
      "D": "A suit for conduct that actually violates a right protected by the Fourteenth Amendment."
    },
    "answer": "D",
    "explanation": "United States v. Georgia confirms Congress may abrogate immunity for actual constitutional violations. Committee opinions of unfairness do not define violations. Commerce powers cannot abrogate immunity. Policy disapproval of state law does not show a constitutional violation.",
    "id": 100
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "Congress directs every state legislature to enact a law requiring helmets for cyclists; what is the best analysis?",
    "options": {
      "A": "It is valid because road safety substantially affects interstate commerce in the aggregate.",
      "B": "It is invalid commandeering, since Congress may not order state legislatures to enact laws.",
      "C": "It is valid because states have accepted federal highway funds in the past.",
      "D": "It is invalid because Congress has no power to regulate any safety matter at all."
    },
    "answer": "B",
    "explanation": "New York v. United States bars compelling state legislatures to enact federal programs, even on a subject within federal power. An effect on commerce might allow direct regulation of riders but not a command to the state. Past funding does not convert a command into a condition. Congress does regulate safety in many areas.",
    "id": 101
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "A federal law requires county clerks to verify the citizenship of every applicant for a federal benefit; which case is most directly on point?",
    "options": {
      "A": "Reno v. Condon, which upheld a restriction on states selling personal data.",
      "B": "Garcia, which upheld generally applicable wage rules as applied to states.",
      "C": "Gregory v. Ashcroft, which required a clear statement before intruding on states.",
      "D": "Printz, which forbids commanding state officers to administer a federal program."
    },
    "answer": "D",
    "explanation": "Printz holds that Congress may not conscript state or local officers to administer a federal regulatory program. Condon involved a generally applicable regulation of state conduct. Garcia concerned a rule that applies equally to private employers. Gregory is a statutory interpretation rule that does not permit an express command.",
    "id": 102
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "Congress forbids states from authorizing online lotteries but does not itself regulate private persons; how should a court rule?",
    "options": {
      "A": "Valid preemption because federal law displaces any contrary state statute automatically.",
      "B": "Valid because a prohibition on state action is not a command to act.",
      "C": "Invalid under Murphy because it directly controls what state legislatures may enact.",
      "D": "Invalid if the states can show they were denied a meaningful voice during passage."
    },
    "answer": "C",
    "explanation": "Murphy held no meaningful difference exists between commanding and prohibiting state legislation, and preemption requires federal regulation of private actors. A bare ban on state authorization regulates no private conduct. The political process claim is not required for an anticommandeering violation.",
    "id": 103
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "A statute limits how all holders of databases, public and private, may disclose medical information; a state argues commandeering; what result?",
    "options": {
      "A": "The law is valid because it regulates states and private parties alike.",
      "B": "The law is invalid because any compliance burden on state staff is commandeering.",
      "C": "The law is invalid because states are not subject to regulation enacted under the commerce power at all.",
      "D": "The law is valid only if the state has voluntarily accepted federal health funds."
    },
    "answer": "A",
    "explanation": "Reno v. Condon upheld a generally applicable restriction that did not require states to regulate their citizens. A compliance burden alone is not commandeering. Garcia allows regulation of states under commerce. Funding acceptance is unnecessary for a direct regulation of this kind.",
    "id": 104
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "A state with a law declining to share data with federal agents is told its law is void because a federal statute forbids such state restrictions; what is the strongest state response?",
    "options": {
      "A": "The statute is void because states are free to nullify federal laws with which they disagree.",
      "B": "The statute is valid preemption because it concerns a federal subject.",
      "C": "The statute is invalid because immigration belongs exclusively to the states.",
      "D": "The statute commandeers by regulating what states may enact, not private conduct."
    },
    "answer": "D",
    "explanation": "After Murphy, a law that only bars states from enacting restrictions is not preemption of private conduct and is vulnerable. States cannot nullify federal law. A federal subject does not excuse commandeering. Immigration is primarily a federal matter, so the exclusivity claim is wrong.",
    "id": 105
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "Congress offers states a choice: regulate hazardous waste under federal standards or let a federal agency regulate directly; is this valid?",
    "options": {
      "A": "No, because attaching a federal standard to state regulation is commandeering, even if states may decline.",
      "B": "Yes, because states may decline and face federal preemption instead of a command.",
      "C": "No, because the states must agree in writing before any federal law applies.",
      "D": "Yes, but the state must receive money equal to its full regulatory costs."
    },
    "answer": "B",
    "explanation": "Hodel upheld a cooperative scheme offering states the option to regulate or be preempted. A federal standard alone is not commandeering when the state may decline. Written agreement is not required for preemption. Full reimbursement is not a condition of validity.",
    "id": 106
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "Congress presents a state with two options, take ownership of dangerous material or regulate it as Congress directs; what did New York v. United States conclude?",
    "options": {
      "A": "The choice was valid since either option left the state free to decide.",
      "B": "The choice was valid because state officials had supported the legislation earlier.",
      "C": "The choice was invalid because neither option could be imposed on its own.",
      "D": "The choice was invalid because Congress lacked any power over radioactive waste."
    },
    "answer": "C",
    "explanation": "The take title provision offered two unconstitutional alternatives, so the choice was illusory. Freedom to pick between impermissible options is no freedom. Official consent cannot enlarge federal power. Congress had commerce power over the waste, which is why it could use other incentives.",
    "id": 107
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "A state court refuses to hear a federal claim solely because the state disagrees with the federal policy; what principle applies?",
    "options": {
      "A": "State courts with adequate jurisdiction generally may not refuse on that ground.",
      "B": "Anticommandeering shields state courts from any duty to apply federal law.",
      "C": "State courts may refuse to hear federal claims whenever the state legislature directs them to refuse.",
      "D": "Federal claims are heard in federal court alone under the Supremacy Clause."
    },
    "answer": "A",
    "explanation": "Testa v. Katt holds that state courts must hear federal claims when they have jurisdiction over analogous claims. Anticommandeering protects legislatures and executives, not courts from applying supreme federal law. A state legislature cannot direct refusal based on disagreement. State courts generally share jurisdiction over federal claims.",
    "id": 108
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "A federal statute's language is ambiguous about whether it governs the qualifications of a state's own judges; which approach applies?",
    "options": {
      "A": "The broadest reading applies, because remedial federal statutes are construed liberally to reach state employers.",
      "B": "The clear statement rule favors reading the law not to reach core state functions.",
      "C": "The statute is void because Congress lacks power to regulate persons who are employed by a state.",
      "D": "The agency's reading must be followed whenever the statute is silent."
    },
    "answer": "B",
    "explanation": "Gregory v. Ashcroft requires unmistakably clear language before federal law is read to alter the balance on state officials' qualifications. Liberal construction does not override that rule. Congress may regulate many state employees under Garcia. After Loper Bright, courts do not simply defer to agencies on ambiguity.",
    "id": 109
  },
  {
    "domain": "legislative_power",
    "chapter": 11,
    "question": "An individual prosecuted under a federal statute argues it intrudes on state sovereignty; may she raise the claim?",
    "options": {
      "A": "No, because a state alone may assert rights under the Tenth Amendment.",
      "B": "No, because the Tenth Amendment states a truism that neither states nor private individuals may enforce in court.",
      "C": "Yes, if the state attorney general joins and asserts the state's sovereign interest.",
      "D": "Yes, because an injured individual may challenge a law that exceeds federal structural limits."
    },
    "answer": "D",
    "explanation": "Bond v. United States held unanimously that an individual may raise a federalism challenge when injured. The rights protect individuals as well as states. The truism reading in Darby does not bar individual standing. No participation by a state official is required.",
    "id": 110
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "A President orders seizure of private rail yards during a strike, although Congress rejected a bill authorizing seizure; which category applies?",
    "options": {
      "A": "The first category, because the President is protecting national security interests.",
      "B": "The second category, because Congress did not formally enact a prohibition.",
      "C": "The third category, because the act conflicts with the expressed or implied will of Congress.",
      "D": "No category, because seizures are outside the Youngstown framework."
    },
    "answer": "C",
    "explanation": "Rejecting seizure authority signals congressional opposition, placing the action at the lowest ebb, as in the steel case. Security claims do not create congressional authorization. Silence is different from an affirmative decision to reject. Youngstown itself concerned seizure and supplies the framework.",
    "id": 111
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "A statute expressly authorizes the President to embargo a hostile nation, and the President does so; what is his position?",
    "options": {
      "A": "His authority is at its maximum, combining his own powers with Congress's delegation.",
      "B": "His authority is at its lowest ebb because trade is assigned to Congress.",
      "C": "His authority lies in a zone of twilight, because trade is a subject that both political branches share.",
      "D": "His authority is void because Congress may not delegate trade matters at all."
    },
    "answer": "A",
    "explanation": "Express authorization places the action in Jackson's first category. The assignment of commerce to Congress makes delegation possible, not the President's action contrary to will. The twilight zone applies when Congress is silent. Trade delegations are common and lawful when properly drafted.",
    "id": 112
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "The President issues a memorandum requiring state courts to comply with an international judgment based on a treaty that is not self executing; what result?",
    "options": {
      "A": "Valid because treaties are supreme federal law that the President may enforce without further legislation.",
      "B": "Valid because the President controls all foreign affairs without limit.",
      "C": "Invalid because the Supreme Court alone may interpret treaties.",
      "D": "Invalid because the President cannot create domestic law from such a treaty."
    },
    "answer": "D",
    "explanation": "Medellin held a non self executing treaty creates no domestic obligation without legislation, so the memorandum had no authority. Supremacy does not give the President lawmaking power. Curtiss-Wright does not grant unlimited foreign affairs power. Courts are not the only interpreters of treaties, and the problem was the lack of legislation.",
    "id": 113
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "Congress requires passports to name a disputed capital as part of a foreign country, contrary to presidential recognition policy; what did Zivotofsky hold?",
    "options": {
      "A": "The statute was valid because Congress controls the content of passports in every respect, whatever the President says.",
      "B": "The statute intruded on the President's exclusive power to recognize foreign sovereigns.",
      "C": "The statute was valid because the President lacked any foreign affairs authority.",
      "D": "The statute was nonjusticiable as a political question for the two branches."
    },
    "answer": "B",
    "explanation": "The Court held recognition exclusive to the President, so Congress could not force a contrary statement, even in the third category. Congress's passport authority did not extend that far. The President plainly holds recognition authority. An earlier decision had rejected the political question defense, so the merits were reached.",
    "id": 114
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "A President relies on a statute allowing him to waive or modify loan provisions to cancel large amounts of debt; which argument is strongest against?",
    "options": {
      "A": "The President lacks authority to act on any economic matter unless a ratified treaty permits the action.",
      "B": "All loan programs are exclusively judicial matters under Article III.",
      "C": "A major policy of vast significance requires clear congressional authorization.",
      "D": "Waive means cancel every obligation, so the statute supports the action."
    },
    "answer": "C",
    "explanation": "Biden v. Nebraska held that the waive or modify language did not authorize cancellation, applying major questions reasoning. No treaty requirement exists for domestic programs. Loans are not exclusively judicial. The Court rejected the expansive reading of waive.",
    "id": 115
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "A company wishes to stop enforcement of an unlawful presidential order; whom would it normally sue?",
    "options": {
      "A": "The executive officials who carry out the order rather than the President himself.",
      "B": "The President alone, because a judicial decree against subordinate officials cannot reach his order.",
      "C": "Congress, because it failed to block the order with legislation.",
      "D": "No one, because presidential orders are immune from all judicial review."
    },
    "answer": "A",
    "explanation": "Suits usually target subordinate officers, as in Youngstown against the Secretary of Commerce, since courts are reluctant to enjoin the President. Franklin noted the difficulty of relief against the President. Congress is not the proper defendant. Presidential action is reviewable through officers.",
    "id": 116
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "A single district judge issues an order barring enforcement of a federal policy against everyone nationwide, though only one plaintiff sued; what does Trump v. CASA indicate?",
    "options": {
      "A": "The order is proper because federal law applies uniformly, so relief must protect persons throughout the country.",
      "B": "The order is proper when the President himself issued the challenged policy.",
      "C": "The order is improper because courts lack authority to enjoin executive policy.",
      "D": "The order likely exceeds equitable authority beyond relief needed for the plaintiff."
    },
    "answer": "D",
    "explanation": "CASA held universal injunctions likely exceed statutory equitable power, with relief limited to what completes relief for plaintiffs. Uniformity alone does not justify universal relief. The President's authorship does not expand judicial power. Courts may enjoin policies as to parties with standing and through class actions.",
    "id": 117
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "In Youngstown, Justice Black's reasoning for the Court relied most on which idea?",
    "options": {
      "A": "Presidential power expands during armed conflict abroad to include control of domestic war production.",
      "B": "The President may not make law absent authority from statute or Constitution.",
      "C": "Courts should defer to the President on war related judgments, including those affecting private property.",
      "D": "The Take Care Clause lets the President take any needed measure."
    },
    "answer": "B",
    "explanation": "Black held the seizure was lawmaking with no statutory or constitutional basis. The opinion rejected automatic wartime expansion of power and deference. The Take Care Clause made the President an executor, not a lawmaker.",
    "id": 118
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "A President claims inherent power to suspend claims in U.S. courts as part of a diplomatic settlement, with a long practice of claims settlement behind him; how did Dames and Moore decide a similar matter?",
    "options": {
      "A": "It struck down the action because no statute mentions the suspension of claims in express terms.",
      "B": "It held the claims were political questions no court may consider.",
      "C": "It upheld the action given related statutes and long congressional acquiescence.",
      "D": "It upheld the action because the President's power is unlimited in diplomacy."
    },
    "answer": "C",
    "explanation": "The Court relied on related legislation and a history of settlements in which Congress acquiesced. No express statute was required. The case was decided on the merits. The Court emphasized its narrow holding and did not announce unlimited power.",
    "id": 119
  },
  {
    "domain": "executive_power",
    "chapter": 12,
    "question": "The President relies on an emergency declaration to take an action that no statute supports; what is the best principle?",
    "options": {
      "A": "An emergency declaration does not itself supply any power that Congress has not granted.",
      "B": "An emergency declaration suspends the separation of powers until it ends.",
      "C": "An emergency declaration places every action automatically in the first category.",
      "D": "An emergency declaration bars courts from reviewing any related action."
    },
    "answer": "A",
    "explanation": "Power must come from the Constitution or statute, as Youngstown and Learning Resources reflect. No suspension of structure follows from a declaration. A declaration is not congressional authorization of every act. Courts may review whether the action fits the statute.",
    "id": 120
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "Congress creates an enforcement agency whose single head may be removed only for neglect of duty; is that restriction valid?",
    "options": {
      "A": "Yes, because Congress may protect any official whose work requires specialized technical expertise.",
      "B": "No, because a single head with significant executive power must be removable by the President.",
      "C": "Yes, because the restriction leaves the President able to remove the head for neglect of duty.",
      "D": "No, because the Constitution permits removal of executive officials through impeachment rather than presidential dismissal."
    },
    "answer": "B",
    "explanation": "Seila Law and Collins hold that a single director wielding significant executive power cannot be shielded by a for-cause rule. Expertise does not create an exception, the availability of removal for neglect of duty still blocks dismissal for policy disagreement, and impeachment is not the only removal mechanism, since the President has an implied removal power.",
    "id": 121
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "A statute lets the Speaker of the House appoint two members of a commission that brings civil enforcement actions; what result?",
    "options": {
      "A": "Valid, because Congress may choose the appointing authority for any office it creates by statute.",
      "B": "Valid, because the commission members are employees who need no constitutionally prescribed appointment.",
      "C": "Invalid, because officials who enforce civil statutes must be appointed by the federal courts.",
      "D": "Invalid, because officers with enforcement power must be appointed as Article II requires, not by Congress."
    },
    "answer": "D",
    "explanation": "Buckley v. Valeo held that persons exercising significant authority under federal law are officers who must be appointed through Article II methods, which exclude congressional leaders. Congress's power to create offices does not include power to appoint their holders, civil enforcement authority is significant authority so the members are not mere employees, and courts of law are only one permitted appointing authority for inferior officers.",
    "id": 122
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "Agency hearing officers take testimony, rule on evidence and issue initial decisions; staff members hire them. How are they classified?",
    "options": {
      "A": "They are officers, so their appointment by agency staff violates the Appointments Clause.",
      "B": "They are employees, because their initial decisions remain subject to later review by the agency.",
      "C": "They are principal officers who must be nominated by the President and confirmed by the Senate.",
      "D": "They are contractors, because hearings are a service that the agency purchases from outside personnel."
    },
    "answer": "A",
    "explanation": "Lucia and Freytag treat adjudicators who hold continuing positions and exercise significant discretion as officers, and staff are not one of the permitted appointing authorities. Agency review does not turn them into employees, their subordinate and reviewable role makes them inferior rather than principal officers, and nothing in the facts suggests outside contracting.",
    "id": 123
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "Adjudicators issue final decisions on large claims that no Senate-confirmed official can review. A litigant challenges their appointment by the department head.",
    "options": {
      "A": "The appointment is valid because department heads may appoint any officer of the department.",
      "B": "The appointment is valid because adjudicators exercise judicial power, which falls outside the Appointments Clause.",
      "C": "Their unreviewable authority is inconsistent with inferior officer status under the Appointments Clause.",
      "D": "The challenge presents a political question committed to the Senate's advice and consent power."
    },
    "answer": "C",
    "explanation": "Arthrex held that an inferior officer must be directed and supervised, and unreviewable final authority is inconsistent with that status, a defect that a review mechanism can cure. Department heads may appoint only inferior officers, labeling the work judicial does not avoid the clause for officials within the executive branch, and the Court routinely decides Appointments Clause disputes.",
    "id": 124
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "A President fires a Federal Trade Commissioner for policy disagreement despite a statute permitting removal only for cause. What result?",
    "options": {
      "A": "The removal is invalid under the multimember commission exception recognized in 1935.",
      "B": "The removal is constitutional because the statutory protection violates Article II after Slaughter.",
      "C": "The removal requires Senate consent because the Senate participated in the commissioner's appointment.",
      "D": "The removal is invalid unless the President first obtains a judicial finding of neglect."
    },
    "answer": "B",
    "explanation": "Trump v. Slaughter overruled Humphrey's Executor and held that commissioners exercising executive power are removable at will. The older multimember exception no longer protects them, Myers rejected a Senate consent requirement for removal, and no judicial finding is required where the statutory protection itself is invalid.",
    "id": 125
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "A statute allows one house of Congress to cancel an agency rule by simple resolution. A regulated firm relying on the rule sues.",
    "options": {
      "A": "The provision is unconstitutional because legislative action requires bicameralism and presentment to the President.",
      "B": "The provision is valid because Congress may condition any delegation on its continuing approval.",
      "C": "The provision is valid because one house is exercising its ordinary investigative and oversight powers.",
      "D": "The provision is unconstitutional when the President has formally objected to the house using it."
    },
    "answer": "A",
    "explanation": "INS v. Chadha held that altering legal rights outside the legislature is legislative action that must pass both houses and be presented to the President. Delegation cannot be conditioned on a one-house veto, cancelling a rule changes legal duties and is not mere oversight, and the President's silence or objection does not alter the constitutional defect.",
    "id": 126
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "Congress directs an agency to set fees sufficient to run an inspection program, capped at a stated sum. A payer claims unlawful delegation.",
    "options": {
      "A": "The statute fails because setting the amount of a charge is a power Congress cannot share.",
      "B": "The statute fails because fees must be fixed by Congress each year through separate appropriations.",
      "C": "The statute survives if, and to the extent that, a court finds the agency's fee reasonable.",
      "D": "The statute likely survives because Congress supplied an intelligible principle limiting purpose and amount."
    },
    "answer": "D",
    "explanation": "Under the intelligible principle test applied in Consumers' Research, a stated purpose and ceiling give sufficient guidance. Congress may let agencies set charges within limits, annual appropriation is not required for every funding device, and the delegation question turns on the statute's guidance rather than a later judicial view of reasonableness.",
    "id": 127
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "An agency seeks civil penalties for conduct closely resembling common law fraud, using its own judge with binding factual findings.",
    "options": {
      "A": "No jury is required because every statutory claim enforced by the government is a public right.",
      "B": "No jury is required because the Seventh Amendment reaches suits between private parties, not government enforcement.",
      "C": "A jury trial is required because punitive penalties for fraud-like claims are legal in nature.",
      "D": "A jury trial is required because every agency claim for money must be heard in court."
    },
    "answer": "C",
    "explanation": "SEC v. Jarkesy held that penalties designed to punish, on claims resembling common law fraud, carry the Seventh Amendment jury right. The public rights exception does not cover every government claim, the amendment can apply when the government sues, and not every agency claim for money must be heard in court.",
    "id": 128
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "A court must decide the meaning of an ambiguous statutory term that an agency has interpreted. Which approach applies now?",
    "options": {
      "A": "The court exercises independent judgment, although the agency's consistent views may still inform it.",
      "B": "The court must accept any reasonable agency reading of the provision whenever the statute is found ambiguous.",
      "C": "The court must disregard every agency view as irrelevant to the meaning of federal statutes.",
      "D": "The court must refer the ambiguity to Congress for clarification before deciding the case."
    },
    "answer": "A",
    "explanation": "Loper Bright overruled Chevron and requires independent judicial judgment while allowing respect for informative, long-standing agency views. Mandatory deference to reasonable readings was the rejected Chevron rule, the Court did not bar all consideration of agency expertise, and federal courts do not send interpretive questions to Congress.",
    "id": 129
  },
  {
    "domain": "executive_power",
    "chapter": 13,
    "question": "An agency relies on a little-used provision to impose a sweeping nationwide program with large economic effects. What inquiry is likely?",
    "options": {
      "A": "Whether the agency acted during a recess of the Senate when it adopted the program.",
      "B": "Whether the agency used notice and comment, which would by itself establish its authority.",
      "C": "Whether the statute's words could possibly be stretched to include the agency's chosen program.",
      "D": "Whether Congress clearly authorized a program of such vast economic and political significance."
    },
    "answer": "D",
    "explanation": "The major questions doctrine demands clear authorization for extraordinary claims of power. A Senate recess matters to appointments rather than rulemaking authority, proper procedure cannot supply authority that the statute withholds, and a merely possible reading of the words is not enough when the claimed power is extraordinary.",
    "id": 130
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "Congress directs that passports list a disputed city as part of a foreign state the President refuses to recognize. What result?",
    "options": {
      "A": "The statute controls, because passports fall within Congress's power over naturalization and travel documents.",
      "B": "The dispute is a political question because it concerns foreign affairs and cannot be decided.",
      "C": "The statute is invalid, because recognition of foreign sovereigns belongs exclusively to the President.",
      "D": "The President must comply because the statute places executive action in Jackson's lowest category."
    },
    "answer": "C",
    "explanation": "Zivotofsky v. Kerry held that recognition is an exclusive presidential power and that Congress cannot force the executive to contradict it in official documents. Congress's powers over documents do not override it, the Court decided the merits rather than treating the dispute as nonjusticiable, and falling in the lowest category does not defeat an exclusive presidential power.",
    "id": 131
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "A treaty promises rights to foreign nationals but has no implementing statute and is not self-executing. A President orders state courts to comply.",
    "options": {
      "A": "The order fails, because the President cannot alone turn a non-self-executing treaty into domestic law.",
      "B": "The order binds state courts because every treaty is automatically enforceable federal law under Article VI.",
      "C": "The order binds state courts because the President may displace state procedure whenever diplomacy requires.",
      "D": "The order fails because the Senate consented to the treaty by fewer than three quarters."
    },
    "answer": "A",
    "explanation": "Medellín v. Texas held that a non-self-executing treaty requires legislation and that a presidential memorandum could not supply it. Article VI does not make every treaty judicially enforceable without implementation, there is no general diplomatic power to override state procedure, and the Senate consent requirement is two thirds of Senators present.",
    "id": 132
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "A President settles claims with a foreign state through an executive agreement, suspending private lawsuits. Congress has long accepted such settlements.",
    "options": {
      "A": "The agreement is void because every international commitment requires Senate consent by two thirds.",
      "B": "The agreement is void because the judicial power forbids any suspension of pending private claims.",
      "C": "The agreement is valid because the President's Commander in Chief power covers all foreign disputes.",
      "D": "The agreement is likely valid given the long history of congressional acquiescence in claims settlement."
    },
    "answer": "D",
    "explanation": "Dames & Moore v. Regan upheld claim suspension based on related statutes and longstanding congressional acquiescence. Executive agreements need not receive Senate consent, the judicial power does not prevent the settlement of claims that Congress has implicitly accepted, and the Commander in Chief Clause does not give power over every foreign dispute.",
    "id": 133
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "After a sudden armed attack on the nation, the President orders a blockade before Congress meets. Which statement is most accurate?",
    "options": {
      "A": "The blockade is void because no military action may precede a formal declaration of war.",
      "B": "The President may respond to the attack, as the Prize Cases recognized for Lincoln's blockade.",
      "C": "The blockade is lawful if the Supreme Court first certifies that a state of war exists.",
      "D": "The President may initiate any war whenever the Commander in Chief considers it advisable."
    },
    "answer": "B",
    "explanation": "The Prize Cases held that the President must meet an insurrection or attack without waiting for a declaration. A formal declaration is not a precondition to defensive action, courts do not certify the existence of war in advance, and the defensive power does not authorize initiating any war the President chooses.",
    "id": 134
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "A lone member of Congress sues, alleging that an overseas air campaign violated the War Powers Resolution. What is most likely?",
    "options": {
      "A": "The court will enjoin the campaign because the statute creates a private right for legislators.",
      "B": "The court will decide the merits because war powers disputes present ordinary legal questions for judges.",
      "C": "The court will uphold the campaign because the War Powers Resolution has been repealed.",
      "D": "The court will likely dismiss for lack of standing or as a political question."
    },
    "answer": "D",
    "explanation": "Lower courts have consistently refused to hear such suits, citing legislator standing limits and political question concerns. The Resolution creates no private injunctive right for individual members, war powers claims are often held nonjusticiable, and the statute has not been repealed.",
    "id": 135
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "A citizen captured abroad during authorized hostilities is held as an enemy combatant at a domestic military facility. What process applies?",
    "options": {
      "A": "None, because the authorization for force displaces the Due Process Clause during hostilities.",
      "B": "A full criminal trial is required under the plurality opinion that decided the question.",
      "C": "Notice of the factual basis and a fair chance to rebut before a neutral decisionmaker.",
      "D": "An internal military review that the detainee has no right to attend or contest."
    },
    "answer": "C",
    "explanation": "The Hamdi plurality allowed detention under the authorization but required notice and a meaningful opportunity to contest before a neutral decisionmaker. War does not erase due process, the plurality did not require a criminal trial although Justice Scalia would have required prosecution or suspension, and a closed internal review would not satisfy the standard.",
    "id": 136
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "Congress removes habeas jurisdiction over detainees at a naval base under de facto American control without formally suspending the writ.",
    "options": {
      "A": "The statute is unconstitutional if no adequate substitute for habeas review is provided.",
      "B": "The statute is valid because aliens held outside the fifty states have no habeas protection.",
      "C": "The statute is valid because Congress may regulate federal jurisdiction without any constitutional limit.",
      "D": "The statute is unconstitutional because suspending the writ of habeas corpus belongs to the President alone."
    },
    "answer": "A",
    "explanation": "Boumediene held that the Suspension Clause applied at Guantanamo and that the substitute procedure was inadequate. Location outside state borders was not dispositive, the Exceptions Clause power does not permit evading the Suspension Clause, and the clause appears in Article I, which points to Congress rather than the President.",
    "id": 137
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "The President relies on an emergency statute authorizing regulation of imports to impose a broad schedule of tariffs.",
    "options": {
      "A": "The tariffs are valid because a power to regulate imports has always carried a power to set duties.",
      "B": "The tariffs are unauthorized because the power to regulate imports does not include power to tax.",
      "C": "The tariffs are valid because action concerning foreign commerce lies beyond judicial review.",
      "D": "The tariffs are unauthorized because Congress cannot delegate any tariff authority to the President."
    },
    "answer": "B",
    "explanation": "Learning Resources held that the emergency statute does not authorize tariffs, since regulation does not ordinarily include taxation. Regulatory language has not ordinarily been read to confer a taxing power, courts did review the foreign commerce question, and Congress has validly delegated tariff authority under other statutes, as Hampton illustrates.",
    "id": 138
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "Military commissions created by executive order depart from procedures that a statute governing military justice requires. What result?",
    "options": {
      "A": "The commissions are valid because the Commander in Chief may design trial procedures without statute.",
      "B": "The commissions are valid because no court may examine military trials during armed conflict.",
      "C": "The commissions are invalid because the Constitution forbids military commissions in every circumstance.",
      "D": "The commissions are invalid because the President acted contrary to limits Congress had imposed."
    },
    "answer": "D",
    "explanation": "Hamdan struck down commissions that conflicted with the Uniform Code of Military Justice, a lowest-ebb situation. Commander in Chief power does not override the statute, federal courts did review the commissions, and Quirin shows that military commissions can be lawful in some circumstances.",
    "id": 139
  },
  {
    "domain": "executive_power",
    "chapter": 14,
    "question": "A President federalizes a state's Guard to enforce federal law, claiming inability with regular forces, though the regular military was never considered.",
    "options": {
      "A": "The action is beyond review because militia matters are committed to the President's judgment.",
      "B": "A court may block it because the statutory condition concerning the regular forces appears unmet.",
      "C": "The action is valid because any local protest automatically constitutes a rebellion against federal authority.",
      "D": "A court must block it because federalizing the Guard always requires the Governor's consent."
    },
    "answer": "B",
    "explanation": "Trump v. Illinois declined to stay relief after concluding that regular forces likely means the regular military, so the condition had not been shown. The Court did review the statute, protest is not automatically rebellion, and federal law allows the Guard to be called into federal service when statutory conditions are met.",
    "id": 140
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "A special prosecutor subpoenas presidential recordings for a pending criminal trial, and the President asserts only a general confidentiality interest.",
    "options": {
      "A": "The privilege yields, because the specific need for evidence outweighs a generalized confidentiality interest.",
      "B": "The privilege controls, because presidential communications are absolutely protected from any judicial process.",
      "C": "The court lacks power to decide, because the President alone defines the scope of executive privilege.",
      "D": "The privilege yields, because the Constitution contains no basis whatsoever for any presidential confidentiality."
    },
    "answer": "A",
    "explanation": "United States v. Nixon held that a generalized interest in confidentiality must yield to a demonstrated specific need in a criminal case. The privilege is presumptive rather than absolute, the Court claimed authority to decide its scope, and the Court recognized that the privilege does have a constitutional foundation in the separation of powers.",
    "id": 141
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "A dismissed federal employee sues a former President for damages, alleging that the dismissal was ordered out of retaliation.",
    "options": {
      "A": "The President has qualified immunity, the same protection that is given to other federal officials.",
      "B": "The President has no immunity, because the suit was filed after he left office.",
      "C": "The President has absolute civil immunity for acts within the outer perimeter of official responsibility.",
      "D": "The President has immunity if he can prove that he acted in subjective good faith."
    },
    "answer": "C",
    "explanation": "Nixon v. Fitzgerald granted absolute immunity from damages for official acts, even when bad motive is alleged. Qualified immunity is what aides and cabinet members receive, immunity for official acts survives departure from office, and a good faith inquiry would defeat the purpose of absolute protection.",
    "id": 142
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "A plaintiff sues a sitting President over an alleged tort committed years before the President took office.",
    "options": {
      "A": "The suit must be stayed until the President's term ends to protect the office.",
      "B": "The suit may proceed, because no immunity covers unofficial conduct that preceded the presidency.",
      "C": "The suit is barred by absolute immunity covering every civil claim against a sitting President.",
      "D": "The suit may proceed once the House of Representatives approves the claim by majority vote."
    },
    "answer": "B",
    "explanation": "Clinton v. Jones held that a sitting President has no immunity from civil suit for unofficial prior conduct, and postponement is not constitutionally required. A stay is discretionary rather than mandatory, absolute immunity attaches to official acts only, and no House approval requirement exists.",
    "id": 143
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "A former President is prosecuted for allegedly pressuring a state official through private campaign channels. Which analysis applies first?",
    "options": {
      "A": "Whether the President was motivated by a desire to remain in office or personal gain.",
      "B": "Whether the House impeached and the Senate convicted him for the same conduct.",
      "C": "Whether the conduct violated a federal statute, since unlawful acts fall outside official duties.",
      "D": "Whether the conduct was official or unofficial, since unofficial acts receive no immunity."
    },
    "answer": "D",
    "explanation": "Trump v. United States requires classifying the conduct, with no immunity for unofficial acts. The Court barred inquiry into motive in that classification, held that prior conviction after impeachment is not required, and held that an alleged violation of law alone does not make an act unofficial.",
    "id": 144
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "A House committee subpoenas a sitting President's private financial records from his accountant. How will a court proceed?",
    "options": {
      "A": "It will enforce the subpoena without any special inquiry, because congressional investigative power is unlimited.",
      "B": "It will quash the subpoena, because a sitting President is beyond the reach of congressional inquiry.",
      "C": "It will weigh the legislative purpose, other sources, breadth and burden on the presidency.",
      "D": "It will refer the dispute to the Senate, which alone decides questions about presidential papers."
    },
    "answer": "C",
    "explanation": "Trump v. Mazars requires careful separation of powers analysis, asking whether the purpose warrants involving the President, whether other sources exist, whether the subpoena is narrow and what burdens it imposes. Investigative power has limits, Congress may sometimes obtain such information, and courts rather than the Senate resolve the dispute.",
    "id": 145
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "A state grand jury subpoenas a sitting President's personal financial records in a criminal investigation. What result?",
    "options": {
      "A": "No absolute immunity or heightened need standard applies, though ordinary objections remain available.",
      "B": "The subpoena is barred, because a state may direct no process toward a sitting President.",
      "C": "The subpoena is valid if the prosecutor first shows a demonstrated and specific need for it.",
      "D": "The subpoena must be approved by the Attorney General before a state court may enforce it."
    },
    "answer": "A",
    "explanation": "Trump v. Vance rejected absolute immunity and declined to impose a heightened need standard, while preserving challenges for bad faith, overbreadth and interference with duties. A blanket bar was rejected, the proposed demonstrated need standard was rejected too, and no federal approval requirement exists.",
    "id": 146
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "A presidential aide is sued for damages for carrying out a surveillance program later held unconstitutional. What protection applies?",
    "options": {
      "A": "Absolute immunity, because the aide shares the President's protection when following orders.",
      "B": "No protection, because official immunity is a privilege belonging to the President and no one else.",
      "C": "Absolute immunity, provided that the aide acted to protect the national security of the country.",
      "D": "Qualified immunity, which shields him unless clearly established rights known to reasonable persons were violated."
    },
    "answer": "D",
    "explanation": "Harlow v. Fitzgerald holds that presidential aides generally receive qualified immunity, measured by clearly established law. Aides do not share the President's absolute civil immunity, officials other than the President do have some protection, and Mitchell v. Forsyth rejected absolute immunity for national security functions of the Attorney General.",
    "id": 147
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "A removed judge challenges the Senate's use of a committee to receive evidence in his impeachment trial.",
    "options": {
      "A": "The court will reverse, because due process requires the full Senate to hear every witness.",
      "B": "The court will not decide it, since trying impeachments is committed to the Senate.",
      "C": "The court will reverse the judgment unless the House consented to the committee procedure beforehand.",
      "D": "The court will decide whether the judge's offense was indictable under federal law."
    },
    "answer": "B",
    "explanation": "Nixon v. United States held the question nonjusticiable because of the textual commitment to the Senate and the lack of manageable standards for the word try. The Court therefore did not impose a full Senate hearing requirement, House consent is irrelevant to Senate trial procedure, and indictability was not at issue.",
    "id": 148
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "The President pardons an associate for a federal offense before charges are filed. A state then charges the same conduct.",
    "options": {
      "A": "The pardon bars the state prosecution, because presidential pardons reach every offense against anyone.",
      "B": "The pardon is void, because no pardon may issue before a charge or conviction.",
      "C": "The pardon covers the federal offense but does not prevent the state prosecution.",
      "D": "The pardon is void unless the Senate consents to it by a two thirds vote."
    },
    "answer": "C",
    "explanation": "The pardon power covers offenses against the United States and may be exercised before charges, as Ex parte Garland recognized. It does not reach state offenses, timing before charges does not invalidate it, and pardons require no Senate consent.",
    "id": 149
  },
  {
    "domain": "executive_power",
    "chapter": 15,
    "question": "The House impeaches a cabinet officer by majority vote; 60 of 100 Senators, all present, vote to convict.",
    "options": {
      "A": "The officer is not removed, because conviction requires two thirds of members present.",
      "B": "The officer is removed, because a simple majority of the Senate suffices for conviction.",
      "C": "The officer is removed once the Supreme Court has reviewed and affirmed the Senate's judgment.",
      "D": "The officer is not removed, because cabinet officers are not subject to impeachment."
    },
    "answer": "A",
    "explanation": "Article I requires concurrence of two thirds of members present, and 60 of 100 falls short of 67. A simple majority suffices only for impeachment in the House, the Supreme Court plays no confirming role, and civil officers including cabinet secretaries are impeachable.",
    "id": 150
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "A federal statute bars states from imposing labeling requirements differing from federal ones. A tort verdict demands an added warning.",
    "options": {
      "A": "The verdict stands, because common law damages awards fall outside the state requirements federal statutes address.",
      "B": "The verdict stands, because the Supremacy Clause reaches state statutes and constitutions rather than judgments.",
      "C": "The verdict is preempted if the manufacturer could not physically comply with both duties.",
      "D": "The verdict is likely preempted, because a damages duty can impose a different labeling requirement."
    },
    "answer": "D",
    "explanation": "Express clauses barring different requirements reach common law duties, as Riegel and Durnell show. Damages awards can count as requirements, the Supremacy Clause covers judge-made state law, and express preemption does not require impossibility of compliance.",
    "id": 151
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "Federal law regulates an area so thoroughly that no room remains for states. A state enacts an identical rule with penalties.",
    "options": {
      "A": "The state rule survives, because it merely duplicates federal standards and creates no conflict.",
      "B": "The state rule is preempted, because field preemption bars even parallel state regulation.",
      "C": "The state rule survives unless Congress expressly named that state in the federal statute.",
      "D": "The state rule is preempted if a regulated party could not obey both rules."
    },
    "answer": "B",
    "explanation": "Field preemption displaces all state regulation within the occupied area, including consistent rules, as Arizona v. United States held for alien registration. Consistency does not save a rule in an occupied field, no statute need name a state, and impossibility is a separate conflict doctrine.",
    "id": 152
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "A federal rule requires generic drug labels to match the brand label. A patient claims the generic maker should have warned more.",
    "options": {
      "A": "The claim survives, because every drug maker may strengthen warnings on its own at any time.",
      "B": "The claim survives, because the generic maker could have simply stopped selling the drug.",
      "C": "The claim is preempted, because the maker could not change the label without federal permission.",
      "D": "The claim is preempted, because federal drug law expressly forbids all state tort suits."
    },
    "answer": "C",
    "explanation": "PLIVA v. Mensing found impossibility because generic makers cannot unilaterally change labels. Only some makers, such as brand-name firms, may add warnings pending approval, Bartlett rejected the stop-selling argument, and federal drug law contains no express ban on all tort suits for drugs.",
    "id": 153
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "A state requires that fruit have a higher oil content than federal rules; growers can meet both by waiting longer.",
    "options": {
      "A": "No impossibility exists, so the state rule survives unless it obstructs federal objectives.",
      "B": "The rule is preempted, because any stricter state standard conflicts with a federal one.",
      "C": "The rule is preempted, because agricultural products are an exclusively federal field.",
      "D": "The rule survives without further inquiry, because states retain freedom to exceed federal requirements."
    },
    "answer": "A",
    "explanation": "Florida Lime held that stricter rules that can be satisfied together do not create impossibility, though obstacle analysis still applies. Stricter standards do not automatically conflict, agriculture is not an exclusively federal field, and states may not exceed federal rules when doing so frustrates federal purposes or is expressly barred.",
    "id": 154
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "A safety standard gives carmakers a choice of restraint systems to encourage variety. A tort claim says one option was negligent.",
    "options": {
      "A": "The claim survives, because a savings clause preserves every common law claim from preemption.",
      "B": "The claim is likely preempted if the choice was a significant objective of the regulation.",
      "C": "The claim is preempted, because any federal safety standard displaces all state product law.",
      "D": "The claim survives, because agencies lack power to preempt state law through regulations."
    },
    "answer": "B",
    "explanation": "Geier held that a claim frustrating a deliberate mix of options is preempted, while Williamson shows that not every choice is a significant objective. A savings clause does not eliminate ordinary conflict principles, one standard does not displace all product law, and regulations can preempt.",
    "id": 155
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "Congress states that no state may authorize a certain business activity. A state repeals its ban and permits the activity.",
    "options": {
      "A": "The federal law preempts the repeal, because Congress may direct state legislatures under supremacy.",
      "B": "The federal law preempts the repeal, because permitting an activity is a form of obstruction.",
      "C": "The repeal is invalid, because states must keep prohibitions that Congress favors in place.",
      "D": "The federal law is an unconstitutional command to states rather than valid preemption."
    },
    "answer": "D",
    "explanation": "Murphy v. NCAA held that forbidding states to authorize conduct commandeers state legislatures, while preemption operates on private actors. The Supremacy Clause grants no power to instruct legislatures, obstruction analysis cannot rescue a direct command, and states have no duty to keep prohibitions.",
    "id": 156
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "A federal law preempts state rules related to plans. A state regulates what intermediaries pay pharmacies, raising plan costs indirectly.",
    "options": {
      "A": "The law is preempted, because any state law raising a plan's costs relates to it.",
      "B": "The law is preempted, because pharmacy regulation is a field occupied by federal law.",
      "C": "The law likely survives, because mere cost effects do not dictate plan benefit choices.",
      "D": "The law survives if the state first obtains approval from the responsible federal agency."
    },
    "answer": "C",
    "explanation": "Rutledge held that rate regulation that increases costs without forcing particular plan structures does not relate to plans. Cost effects alone are insufficient, pharmacy regulation is not an occupied field, and no federal approval requirement exists.",
    "id": 157
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "A federal statute expressly preempts some state law. A party argues that the clause forecloses any implied conflict preemption.",
    "options": {
      "A": "An express clause does not automatically displace ordinary conflict principles, as Geier illustrates.",
      "B": "An express clause excludes implied preemption, since Congress has spoken to the subject directly.",
      "C": "An express clause means courts must apply a strong presumption in favor of broad preemption.",
      "D": "An express clause converts the entire subject into an exclusively federal field of regulation."
    },
    "answer": "A",
    "explanation": "Geier applied conflict preemption despite an express clause and a savings clause. Express language does not bar implied analysis, Franklin Trust declines to use a presumption either way when text is express and reads the words plainly, and a clause covering some matters does not occupy the whole subject.",
    "id": 158
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "A state bans new nuclear plants for economic reasons; federal law occupies the field of nuclear safety regulation.",
    "options": {
      "A": "The ban is preempted, because every state law touching nuclear energy intrudes on the federal field.",
      "B": "The ban likely survives, because its economic purpose falls outside the occupied safety field.",
      "C": "The ban survives if the federal agency formally approves the state's economic findings.",
      "D": "The ban is preempted, because it makes compliance with federal licensing physically impossible."
    },
    "answer": "B",
    "explanation": "Pacific Gas & Electric held that states may act on economic grounds because the federal field concerns radiological safety. The field is not all nuclear matters, no federal approval of economic findings is required, and declining to build does not make compliance with a license impossible.",
    "id": 159
  },
  {
    "domain": "federalism",
    "chapter": 16,
    "question": "A court considers whether federal regulators would have rejected a stronger drug warning. Who decides, and on what standard?",
    "options": {
      "A": "The jury decides by guessing what the agency might reasonably have done under the circumstances.",
      "B": "The jury decides using clear and convincing evidence about likely future agency behavior.",
      "C": "The judge decides whether the agency, fully informed and acting with legal force, rejected it.",
      "D": "The judge decides simply by asking whether the manufacturer believed approval was unlikely."
    },
    "answer": "C",
    "explanation": "Merck v. Albrecht makes this a question of law for the judge, requiring that the agency was fully informed and rejected the warning through action carrying legal force. Jury speculation is improper, the standard is not a prediction of future behavior, and the maker's belief is not enough.",
    "id": 160
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "A state bans importing out-of-state waste to preserve landfill space, while allowing identical waste generated inside the state.",
    "options": {
      "A": "Valid, because preserving landfill space is a legitimate interest that justifies any reasonable measure.",
      "B": "Invalid, unless the state shows that nondiscriminatory alternatives are inadequate to meet its goal.",
      "C": "Valid, because waste is not an article of commerce protected by the Constitution at all.",
      "D": "Invalid, because states lack power to regulate the disposal of waste inside their own borders."
    },
    "answer": "B",
    "explanation": "City of Philadelphia v. New Jersey treats origin-based discrimination as almost always invalid when nondiscriminatory options exist. A legitimate goal does not justify discrimination, waste is an article of commerce, and states may regulate disposal evenhandedly.",
    "id": 161
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "A state bans live fish imports after proving they carry parasites that no inspection method can detect. A dealer sues.",
    "options": {
      "A": "The ban may survive strict scrutiny because no adequate nondiscriminatory alternative has been shown to exist.",
      "B": "The ban fails because any law treating out-of-state goods differently is invalid without exception.",
      "C": "The ban survives because health laws receive review for a rational relation to their purpose.",
      "D": "The ban fails because the Commerce Clause grants Congress exclusive power over wildlife diseases."
    },
    "answer": "A",
    "explanation": "Maine v. Taylor upheld such a ban on those findings. Discrimination is not invalid per se if strict scrutiny is met, a health purpose does not lower review for a facially discriminatory law, and Congress's commerce power is not exclusive over wildlife disease.",
    "id": 162
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "A facially neutral labeling law raises costs only for out-of-state growers and strips their recognized quality grade.",
    "options": {
      "A": "It survives because a law that does not mention state lines cannot discriminate against commerce.",
      "B": "It survives because consumer protection laws are exempt from dormant commerce review.",
      "C": "It fails because states lack authority to require labeling on goods sold within the state.",
      "D": "It discriminates in effect, so the state must justify it and show lack of alternatives."
    },
    "answer": "D",
    "explanation": "Hunt v. Washington State Apple Advertising Commission found discrimination in practical effect. Neutral wording does not immunize a law, consumer protection receives no exemption, and states may require labels that do not discriminate or excessively burden commerce.",
    "id": 163
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "An evenhanded rule requires larger truck mudflaps, costing interstate carriers heavily while offering slight local safety benefits.",
    "options": {
      "A": "The rule is valid if any legislator could have believed it improved safety at all.",
      "B": "The rule fails under strict scrutiny because it affects vehicles that cross state lines.",
      "C": "The rule is judged by whether its burden is clearly excessive compared with local benefits.",
      "D": "The rule is valid because nondiscriminatory laws are exempt from review under the Commerce Clause."
    },
    "answer": "C",
    "explanation": "Pike balancing applies to evenhanded laws with incidental effects. Mere conceivable rationality is the wrong standard, crossing state lines does not trigger strict scrutiny, and evenhanded laws remain subject to balancing, though deferentially.",
    "id": 164
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "A state sells cement from its own plant and gives residents priority during shortages. An out-of-state buyer sues.",
    "options": {
      "A": "The preference is permissible because the state acts as a market participant selling its goods.",
      "B": "The preference fails because states may not favor their own residents in commercial transactions.",
      "C": "The preference fails unless Congress has expressly approved resident preferences for cement sales.",
      "D": "The preference is permissible because cement is not sold in interstate commerce."
    },
    "answer": "A",
    "explanation": "Reeves v. Stake applied the market participant exception to such a preference. Favoritism by a market participant is allowed, congressional approval is unnecessary under that exception, and cement does move in interstate commerce.",
    "id": 165
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "A state selling its own timber requires buyers to process the logs in-state before export. A mill elsewhere challenges it.",
    "options": {
      "A": "The requirement is valid because the state owns the timber and may impose any conditions.",
      "B": "The requirement is valid because processing is a traditional government function performed by the state.",
      "C": "The requirement likely fails because it regulates a downstream market beyond the state's participation.",
      "D": "The requirement fails because states may not sell natural resources to private purchasers."
    },
    "answer": "C",
    "explanation": "South-Central Timber held that a state cannot use ownership to control downstream processing. Ownership does not allow unlimited conditions, private processing is not a traditional government function, and states may certainly sell their resources.",
    "id": 166
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "A state shrimp license costs nonresident individuals one hundred times the resident fee, without evidence they cause special problems.",
    "options": {
      "A": "The fee is valid because states own the wildlife within their territorial waters.",
      "B": "The fee likely violates the Privileges and Immunities Clause by burdening nonresidents' livelihood.",
      "C": "The fee is valid because the clause protects corporations doing business across state lines, not workers.",
      "D": "The fee violates the First Amendment right of shrimpers to choose their own employment."
    },
    "answer": "B",
    "explanation": "Toomer v. Witsell struck down a discriminatory shrimp license fee affecting nonresidents' commercial livelihood. The ownership theory does not justify the discrimination, the clause protects citizens rather than corporations, and no First Amendment claim arises from the fee.",
    "id": 167
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "A state charges nonresidents much more than residents for a recreational elk hunting license. A nonresident hunter sues.",
    "options": {
      "A": "The fee fails strict review because the clause forbids all differences between residents and nonresidents.",
      "B": "The fee fails because recreational hunting is a fundamental right protected by the clause.",
      "C": "The fee is invalid because Congress has sole authority over elk on state land.",
      "D": "The clause does not apply because recreational hunting is not a fundamental privilege."
    },
    "answer": "D",
    "explanation": "Baldwin held that recreational hunting is not a protected fundamental activity. The clause does not forbid every distinction, hunting for sport is not fundamental, and states have substantial authority over wildlife on their lands.",
    "id": 168
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "Congress clearly authorizes states to favor local insurers. A state does so, and a foreign insurer sues.",
    "options": {
      "A": "The dormant commerce claim fails, though equal protection may still be examined separately.",
      "B": "The claim succeeds because Congress cannot consent to any state burden on interstate commerce.",
      "C": "Both claims fail because congressional consent waives every constitutional objection to the law.",
      "D": "The claim succeeds because the Privileges and Immunities Clause protects foreign corporations."
    },
    "answer": "A",
    "explanation": "Congress may authorize state discrimination against commerce, but consent does not waive equal protection, as Metropolitan Life v. Ward shows. Congress can consent to commerce burdens, consent does not waive other limits, and corporations cannot invoke Article IV.",
    "id": 169
  },
  {
    "domain": "federalism",
    "chapter": 17,
    "question": "A state requires remote sellers with large in-state sales, but no physical presence, to collect sales tax.",
    "options": {
      "A": "The requirement fails because a physical presence is required before any state may tax sales.",
      "B": "The requirement can satisfy nexus through substantial economic and virtual contacts with the state.",
      "C": "The requirement fails because states cannot tax anything connected with interstate commerce.",
      "D": "The requirement is valid without review because sales taxes are exempt from the Commerce Clause."
    },
    "answer": "B",
    "explanation": "Wayfair overruled Quill and allows economic nexus, subject to the Complete Auto factors. The physical presence rule was abandoned, interstate commerce may be taxed fairly, and sales taxes remain subject to Commerce Clause review.",
    "id": 170
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A city police officer beats a suspect in violation of state law and department rules. The officer claims no state action.",
    "options": {
      "A": "No state action exists, because the officer acted contrary to the rules of the state.",
      "B": "No state action exists, because a state can act for itself through its legislature alone.",
      "C": "State action exists, because officers misusing official authority act under color of state law.",
      "D": "State action exists if the department had a written policy that approved such beatings."
    },
    "answer": "C",
    "explanation": "Monroe v. Pape and earlier cases hold that officials abusing authority act for the state. Violating state rules does not remove state action, states act through officers as well as legislatures, and a written policy matters for municipal liability, not for whether the officer is a state actor.",
    "id": 171
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A private nonprofit operates a public access cable channel under a city franchise and bars a producer's show.",
    "options": {
      "A": "It is a state actor, because operating any forum for speech is a traditional public function.",
      "B": "It is a state actor, because a city franchise converts every holder into the government.",
      "C": "It is not a state actor, because private entities stand outside the reach of constitutional limits.",
      "D": "It is not a state actor, since this role is not traditionally, exclusively governmental."
    },
    "answer": "D",
    "explanation": "Halleck held that operating public access channels is not a traditional exclusive public function. Providing a speech forum is not enough, a license or franchise alone does not create state action, and private entities can be state actors under public function or entanglement theories.",
    "id": 172
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A private school receives nearly all revenue from public contracts and fires a teacher for criticizing management. No official was involved.",
    "options": {
      "A": "The firing is private action, since funding and regulation alone do not attribute it.",
      "B": "The firing is state action, because any school that receives public money is the state.",
      "C": "The firing is state action, because education is exclusively a function of state government.",
      "D": "The firing is private action, because teachers have no constitutional rights in any setting."
    },
    "answer": "A",
    "explanation": "Rendell-Baker v. Kohn held that heavy funding did not make such a discharge state action. Public money does not transform the recipient, private education has long existed so it is not exclusively governmental, and public school teachers do have constitutional rights.",
    "id": 173
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A court is asked to enforce a racially restrictive covenant against a willing seller and buyer.",
    "options": {
      "A": "No state action exists, because private parties freely created the covenant by contract.",
      "B": "Judicial enforcement is state action, and enforcing the covenant would deny equal protection.",
      "C": "No state action exists, because courts are neutral arbiters rather than actors for the state.",
      "D": "State action exists if the state legislature had approved the covenant when it was written."
    },
    "answer": "B",
    "explanation": "Shelley v. Kraemer held that judicial enforcement of restrictive covenants is state action. The private origin of the covenant does not prevent court enforcement from being state action, courts are part of the state, and no legislative approval is required.",
    "id": 174
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A city manager posts on a personal account about city business without authority to speak for the city, and blocks a critic.",
    "options": {
      "A": "State action exists, because officials act for the government whenever they discuss public matters.",
      "B": "State action exists, because the critic's comments concerned city policy and public health.",
      "C": "No state action exists for the single reason that social media companies are private businesses.",
      "D": "No state action exists, because actual authority to speak for the city is missing."
    },
    "answer": "D",
    "explanation": "Lindke v. Freed requires both actual authority and a purported exercise of it. Status as an official is not enough, the subject of the critic's comments does not decide the question, and the private ownership of the platform does not stop an official from acting for the state.",
    "id": 175
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A state court tries a civil damages suit without a jury under state law. A defendant invokes the Seventh Amendment.",
    "options": {
      "A": "The amendment requires a jury because every Bill of Rights provision binds the states.",
      "B": "The claim fails because the civil jury right is not incorporated.",
      "C": "The claim fails because the amendment was repealed by the Fourteenth Amendment.",
      "D": "The amendment requires a jury whenever the amount in controversy exceeds twenty dollars."
    },
    "answer": "B",
    "explanation": "The Seventh Amendment civil jury right has not been incorporated, as Bombolis held. Incorporation is selective, the amendment has not been repealed, and the twenty dollar threshold governs federal court suits rather than state proceedings.",
    "id": 176
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "Police seize a vehicle worth far more than the maximum fine for the offense, in a state forfeiture action.",
    "options": {
      "A": "The Excessive Fines Clause binds states, so disproportion review is available.",
      "B": "The clause limits the federal government alone because it has not been applied to states.",
      "C": "The clause applies to states when a state constitution has independently copied its language.",
      "D": "The clause does not reach forfeiture because fines are limited to sentences in criminal cases."
    },
    "answer": "A",
    "explanation": "Timbs v. Indiana incorporated the Excessive Fines Clause, and forfeitures that are at least partly punitive can be fines. The clause is not limited to the federal government, incorporation does not depend on state constitutional text, and civil forfeiture can fall within it.",
    "id": 177
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A regulator tells insurers that doing business with a disfavored advocacy group may bring regulatory trouble. The group sues.",
    "options": {
      "A": "No claim exists, because government officials have no duty to remain silent about groups.",
      "B": "No claim exists, because the insurers are private and therefore free to make their own choices.",
      "C": "A claim may lie, because officials may not coerce private parties to punish protected advocacy.",
      "D": "A claim may lie if the regulator issued a formal written order directing the insurers."
    },
    "answer": "C",
    "explanation": "Vullo and Bantam Books hold that informal coercion can violate the First Amendment. Government may criticize but not threaten, private insurers' freedom does not excuse official coercion, and a formal order is not required.",
    "id": 178
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A county social worker suspects abuse but takes no action; a parent later injures the child in the parent's home.",
    "options": {
      "A": "The county violated due process, because it knew of the danger and had power to act.",
      "B": "The county violated due process, because opening a file created a special relationship with the child.",
      "C": "The county is immune because the Fourteenth Amendment does not apply to county governments.",
      "D": "The county generally has no due process duty to protect against private violence."
    },
    "answer": "D",
    "explanation": "DeShaney held that the clause does not impose a general duty to protect against private harm absent custody or similar restraint. Knowledge and power alone are insufficient, investigating a report does not create a special relationship, and county governments are bound by the amendment.",
    "id": 179
  },
  {
    "domain": "individual_rights",
    "chapter": 18,
    "question": "A statewide private athletic association is governed largely by public school officials acting in their official roles. It sanctions a school.",
    "options": {
      "A": "It is a state actor because public officials are pervasively entwined in it.",
      "B": "It is private because it is separately incorporated under the laws of the state.",
      "C": "It is private because athletic competition is not an exclusive government function.",
      "D": "It is a state actor because every organization that regulates schools is part of government."
    },
    "answer": "A",
    "explanation": "Brentwood Academy found state action based on pervasive entwinement. Separate incorporation does not prevent attribution, the public function test is not the only route, and regulating schools does not alone make an organization governmental.",
    "id": 180
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A state statute says a county may remove a road inspector only for cause; the county fires one without any notice or response opportunity. Does the inspector have a protected interest?",
    "options": {
      "A": "No, because public employment is a privilege that a government may withdraw whenever it wishes.",
      "B": "Yes, because the for cause limit on removal creates a legitimate claim of entitlement to continued employment.",
      "C": "No, because property interests must be created by the Constitution rather than by any state statute.",
      "D": "Yes, because every public employee has a property interest in keeping a government position."
    },
    "answer": "B",
    "explanation": "A statute limiting removal to cause gives the inspector an entitlement, which is property under Roth and Loudermill. The idea that public employment is a withdrawable privilege reflects the discarded rights and privileges distinction. The claim that only the Constitution creates property gets the rule backward, since property comes from independent sources like statutes. The claim that every public employee holds a property interest ignores at will employees, who have none.",
    "id": 181
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A state university does not renew a first year lecturer's one year contract, gives no reason, and makes no public statement. No rule or practice promises renewal. What process is owed?",
    "options": {
      "A": "A hearing before nonrenewal, because teachers at public institutions have a liberty interest in teaching.",
      "B": "A written statement of reasons, because fairness requires explanation whenever a public job ends.",
      "C": "A hearing after nonrenewal, because the lecturer had an expectation of continuing in the position.",
      "D": "None, because the lecturer has no property entitlement and has suffered no stigma plus injury."
    },
    "answer": "D",
    "explanation": "Under Roth, a fixed term contract with no promise of renewal creates no entitlement, and silent nonrenewal creates no liberty interest. A general liberty interest in teaching does not arise from losing one position. No constitutional rule requires reasons whenever public employment ends. A subjective expectation of continuing is only a unilateral hope, which Roth held insufficient.",
    "id": 182
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A police department distributes a flyer naming a resident as a known thief. The resident loses no job, license, or legal status. Which result follows?",
    "options": {
      "A": "No due process claim arises, because harm to reputation alone is not a deprivation of liberty or property.",
      "B": "A claim arises, because defamation by the government is itself a deprivation of a protected liberty interest.",
      "C": "A claim arises, because the flyer imposed a stigma that requires a name clearing hearing beforehand.",
      "D": "No claim arises, because state actors are immune from any liability for statements about residents."
    },
    "answer": "A",
    "explanation": "Paul v. Davis holds that reputational injury standing alone is not a deprivation; a plus factor such as loss of a status is required. The view that government defamation always deprives liberty is exactly what Paul rejected. A stigma without an added change in legal status does not trigger a name clearing hearing. There is no blanket immunity for government statements, and state tort remedies may be available.",
    "id": 183
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A guard negligently leaves a mop bucket on a stairway, and a prisoner falls and breaks an ankle. The prisoner sues under the Due Process Clause. Which result is most likely?",
    "options": {
      "A": "The prisoner wins, because the fall deprived him of liberty without any hearing before it happened.",
      "B": "The prisoner wins, because the guard acted under color of state law while carrying out assigned official duties.",
      "C": "The prisoner loses, because mere negligence does not amount to a deprivation under the Due Process Clause.",
      "D": "The prisoner loses, because prisoners keep no liberty interest of any kind after a conviction."
    },
    "answer": "C",
    "explanation": "Daniels v. Williams and Davidson v. Cannon hold that negligent conduct is not a deprivation. A theory that the fall itself needed a prior hearing ignores that no one decided to injure him. Acting under color of state law satisfies the state action requirement but does not create a constitutional deprivation. Prisoners do retain some liberty interests, as Vitek and Wilkinson show, so that statement is incorrect.",
    "id": 184
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A student at a public high school is suspended for 7 days after a teacher accuses him of starting a fight. He denies it. What must the school generally provide?",
    "options": {
      "A": "A full trial type hearing with counsel and cross examination before any suspension can begin.",
      "B": "Notice of the charges, an explanation of the evidence, and an opportunity to tell his side.",
      "C": "Nothing, because school discipline involves no interest that the Constitution protects from deprivation.",
      "D": "A judicial hearing after the suspension, since school officials cannot act as decision makers."
    },
    "answer": "B",
    "explanation": "Goss v. Lopez requires informal process for short suspensions: notice, an explanation of the evidence if the student denies the charge, and a chance to respond. A trial type hearing with counsel is far more than Goss requires for a 7 day suspension. Students do have protected property and liberty interests in public education. School officials may serve as decision makers, so a judicial hearing afterward is not constitutionally required.",
    "id": 185
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A state ends a resident's disability based benefit after written review and offers a full hearing afterward with back payment. The resident demands a prior oral hearing. Which analysis controls?",
    "options": {
      "A": "The Mathews balancing of private interest, risk of error, and government burden.",
      "B": "The rule that any benefit termination requires an evidentiary hearing before payments stop.",
      "C": "The rule that a state law procedure defines all the process due for state created benefits.",
      "D": "The requirement that the government prove ineligibility by clear and convincing evidence at trial."
    },
    "answer": "A",
    "explanation": "Mathews v. Eldridge governs what process is due and on these facts is likely to approve postdeprivation hearing procedures. Goldberg requires a prior hearing for welfare payments, but it does not extend to every benefit. Loudermill rejected the idea that the state's own procedure defines the constitutional minimum. Clear and convincing proof applies in settings like civil commitment and parental rights, not routine benefit reviews.",
    "id": 186
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A state hospital admits a disoriented man as a voluntary patient without any check of his capacity to consent. He sues, and the State cites its tort remedy. Which result is most likely?",
    "options": {
      "A": "Dismissal, because any intentional misconduct by staff is random and cured by a later tort suit.",
      "B": "Dismissal, because a patient admitted as voluntary has no liberty interest for due process to protect.",
      "C": "Judgment for the man, because no state may rely on tort remedies for any deprivation of liberty.",
      "D": "The claim may proceed, because the deprivation was foreseeable and safeguards could have been required beforehand."
    },
    "answer": "D",
    "explanation": "Zinermon v. Burch holds that when the State delegates power and the risk is predictable, predeprivation safeguards are feasible and a tort remedy may not be enough. Parratt and Hudson cover random and unauthorized acts, not predictable abuse of delegated admission authority. Confinement in a mental hospital plainly implicates liberty. Tort remedies can satisfy due process for some deprivations, so a blanket rejection is incorrect.",
    "id": 187
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A prison moves an inmate into 20 days of disciplinary segregation with conditions similar to administrative segregation. He claims a due process violation. What is the controlling inquiry?",
    "options": {
      "A": "Whether the prison rulebook used mandatory language before officials imposed the segregation.",
      "B": "Whether any segregation, however brief, restricts his movement enough to count as a deprivation of liberty.",
      "C": "Whether the restraint imposes atypical and significant hardship compared with ordinary prison life.",
      "D": "Whether the inmate had a property interest in his previous cell assignment within the facility."
    },
    "answer": "C",
    "explanation": "Sandin v. Conner asks whether the restraint imposes atypical and significant hardship relative to ordinary incidents of prison life. Searching for mandatory rulebook language was the earlier approach that Sandin displaced. Treating every added restriction as a liberty deprivation would constitutionalize routine prison management, which the Court refused to do. A cell assignment is not a property interest, so that inquiry is beside the point.",
    "id": 188
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A county sends a certified letter warning of a tax sale of a home; it returns unclaimed. Officials do nothing further and sell the property. Is the sale constitutional?",
    "options": {
      "A": "No, because officials who learn the notice failed must take further reasonable steps before selling.",
      "B": "Yes, because mailing a certified letter to the address of record satisfies notice whether or not it arrives.",
      "C": "No, because due process requires that the owner actually receive the notice before any sale.",
      "D": "Yes, because publication in a newspaper after the letter returns would be all that is required."
    },
    "answer": "A",
    "explanation": "Jones v. Flowers requires additional reasonable steps, such as posting notice or resending by regular mail, when the government learns that certified mail went unclaimed. A certified mailing is not conclusive once officials know it failed. Due process does not demand actual receipt, only notice reasonably calculated to reach the owner. Publication alone is generally weak when the owner's address is known, as Mullane suggests, and nothing here says it happened.",
    "id": 189
  },
  {
    "domain": "individual_rights",
    "chapter": 19,
    "question": "A state supreme court justice refuses to recuse from an appeal brought by a company whose president spent millions electing him while the case was pending. Which principle applies?",
    "options": {
      "A": "Judicial recusal is a matter of state ethics rules and raises no federal due process question.",
      "B": "Recusal is required by due process when the judge holds a direct financial stake, but not otherwise here.",
      "C": "Recusal is required whenever any party has contributed money to the judge's election campaign.",
      "D": "Due process may require recusal when such spending creates a serious risk of actual bias."
    },
    "answer": "D",
    "explanation": "Caperton v. A.T. Massey Coal Co. held that extraordinary campaign spending by an interested party during a pending case can create a constitutionally intolerable probability of bias. Recusal is not purely a matter of state ethics when the risk is extreme. A direct financial stake as in Tumey is one basis but not the only one. A rule requiring recusal after any contribution would be far broader than Caperton, which addressed exceptional facts.",
    "id": 190
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A state law enacted after a lease was signed forbids landlords from collecting a fee the lease allows. The landlord sues under the Contracts Clause. What is the first inquiry?",
    "options": {
      "A": "Whether the State had a compelling interest and used the least restrictive means to achieve it.",
      "B": "Whether any change at all in the lease terms has occurred as a result of the new statute.",
      "C": "Whether the law substantially impairs the contractual relationship, considering reasonable expectations and prior regulation.",
      "D": "Whether the landlord received just compensation from the State for the value of the lost fee."
    },
    "answer": "C",
    "explanation": "Energy Reserves and Sveen first ask whether the impairment is substantial, weighing the effect on the bargain, expectations, and the history of regulation. Strict scrutiny with least restrictive means is not the Contracts Clause standard. A change in terms is not enough, because minor or foreseeable alterations are permissible. Just compensation is a Takings Clause remedy, not a step in the Contracts Clause analysis.",
    "id": 191
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "Facing a budget shortfall, a State repeals a promise to its own bondholders that certain revenues would be reserved for repayment. Which statement is most accurate?",
    "options": {
      "A": "Courts review more closely because the State impairs its own contract and may act from self interest.",
      "B": "Courts defer, because a legislature may set its own fiscal priorities without searching review.",
      "C": "The repeal is valid if any conceivable legitimate purpose supports the legislature's decision to repeal.",
      "D": "The repeal is invalid because a State may not alter its own contracts."
    },
    "answer": "A",
    "explanation": "United States Trust Co. v. New Jersey applies heightened scrutiny to a State's impairment of its own financial obligations. Complete deference to fiscal choices is rejected precisely because self interest is involved. A conceivable purpose standard is the due process rational basis test, too weak here. A rule that a State may never alter its contracts overstates the law, since reasonable and necessary modifications can survive.",
    "id": 192
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A State bars anyone but licensed pharmacists from selling a common vitamin. A grocer challenges it under due process. What standard applies?",
    "options": {
      "A": "Strict scrutiny, because the right to earn a living is a fundamental liberty under the Constitution.",
      "B": "Intermediate scrutiny, because the law burdens the liberty of contract between grocers and customers.",
      "C": "A test asking whether the law is the least burdensome way to protect the public health.",
      "D": "Rational basis review, requiring only a conceivable legitimate purpose and a rational relation."
    },
    "answer": "D",
    "explanation": "Williamson v. Lee Optical applies deferential rational basis review to economic regulation that does not burden a fundamental right. The right to earn a living is not treated as fundamental for due process. Liberty of contract received heightened protection in the Lochner era, which ended in 1937. Least burdensome means is a narrow tailoring idea that rational basis review does not require.",
    "id": 193
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A city requires every apartment building owner to allow a company to mount a small permanent antenna on the roof. Is this a taking?",
    "options": {
      "A": "No, because the antenna is small and barely affects the value or use of the building.",
      "B": "Yes, because a permanent physical occupation is a taking no matter how small it is.",
      "C": "No, because the city may regulate rental property under its police power without paying.",
      "D": "Yes, but the owner must first show a loss of all economically beneficial use of the building."
    },
    "answer": "B",
    "explanation": "Loretto holds that a permanent physical occupation authorized by government is a taking regardless of size. Small size affects the amount of compensation, not liability. The police power does not permit physical occupation without payment. A total loss of economic use is the separate Lucas rule and is not required for physical invasions.",
    "id": 194
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A new wetlands rule reduces a parcel's value by 80 percent, but the owner may still farm it. Which analysis applies?",
    "options": {
      "A": "The Penn Central factors of economic impact, investment backed expectations, and character of the action.",
      "B": "The categorical Lucas rule, because losing 80 percent of value is treated as a total deprivation of use.",
      "C": "The per se physical invasion rule, because government has effectively seized the development value.",
      "D": "The Nollan and Dolan exaction tests, because the government is demanding a property interest."
    },
    "answer": "A",
    "explanation": "With remaining economic use and no physical invasion, Penn Central's ad hoc balancing applies. Lucas requires loss of all economically beneficial use, not 80 percent. A value loss from a use restriction is not a physical occupation. Exaction tests apply when a permit is conditioned on giving up property or money, which did not happen here.",
    "id": 195
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A county seizes a house for 9,000 dollars in unpaid taxes, sells it at a fair auction for 60,000 dollars, and keeps everything. What result?",
    "options": {
      "A": "No taking occurred, because an owner who fails to pay taxes forfeits all interest in the property.",
      "B": "A taking occurred, and compensation must equal the appraised market value minus the tax debt.",
      "C": "A taking occurred, because the county may not keep the surplus beyond what it was owed.",
      "D": "No taking occurred, because a tax sale is an exercise of the taxing power beyond the Fifth Amendment."
    },
    "answer": "C",
    "explanation": "Tyler v. Hennepin County holds that retaining the surplus beyond the debt can be a taking. Forfeiture of all interest for nonpayment was the position Tyler rejected. Measuring by appraised value was rejected in Pung for fairly conducted tax sales, where the auction price is the baseline. The taxing power does not remove the county's duty to return excess proceeds.",
    "id": 196
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A town grants a building permit only if the owner donates land for a park unconnected to any impact of the project. Which test is most directly violated?",
    "options": {
      "A": "The public use requirement, because parks are not public uses that justify government acquisition.",
      "B": "The essential nexus requirement linking a permit condition to the development's harm.",
      "C": "The substantially advances test, which decides whether a regulation is a taking under the Fifth Amendment.",
      "D": "The background principles exception, which excuses regulation that mirrors existing nuisance law."
    },
    "answer": "B",
    "explanation": "Nollan requires an essential nexus between the condition and the harm the development causes, and Dolan adds rough proportionality. A park is plainly a public use; the problem is obtaining it as an unrelated condition. Lingle rejected the substantially advances formula as a takings test. Background principles concern what uses an owner never had, which is not the issue.",
    "id": 197
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A legislature sets a schedule of traffic fees that applies to all new homes. A builder says it is excessive. After Sheetz, which statement is correct?",
    "options": {
      "A": "Legislative fees are exempt from takings review because general rules are checked by the political process.",
      "B": "Every legislative fee is a per se physical taking that the government must refund to the builder.",
      "C": "The builder must prove that the fee destroys all economically beneficial use of the lot.",
      "D": "The fee is not exempt from Nollan and Dolan merely because a legislature enacted it."
    },
    "answer": "D",
    "explanation": "Sheetz held that the Takings Clause does not distinguish legislative from administrative permit conditions, though it left open how proportionality applies to fee schedules. A legislative exemption is exactly what the Court rejected. Treating fees as physical takings confuses money exactions with occupations. Loss of all use is the Lucas test, which is unrelated to permit conditions.",
    "id": 198
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A city condemns occupied homes for a redevelopment plan that will lease the land to a private firm for offices. Owners claim no public use. Likely result?",
    "options": {
      "A": "The owners win, because the city itself must own and operate any condemned property for public use.",
      "B": "The owners win, because transferring property to a private party is forbidden in every circumstance.",
      "C": "The city prevails if a comprehensive development plan gives the taking a genuine public purpose.",
      "D": "The city prevails because paying just compensation makes any condemnation for redevelopment a public use."
    },
    "answer": "C",
    "explanation": "Kelo upheld economic development condemnation under a comprehensive plan, treating public purpose as sufficient. Public ownership and operation is not required, as Midkiff and Berman show. Transfers to private parties are not automatically invalid. Paying just compensation does not supply a public use, which is a separate requirement that the city must still satisfy before it may condemn.",
    "id": 199
  },
  {
    "domain": "individual_rights",
    "chapter": 20,
    "question": "A jury awards 2,000 dollars in compensatory damages and 2 million dollars in punitive damages for a modest deceptive sales practice. The defendant appeals on due process grounds. Which result is most likely?",
    "options": {
      "A": "The award is likely excessive, given the extreme ratio and the modest reprehensibility of the conduct.",
      "B": "The award stands, because juries have unlimited authority over punitive damages under state law.",
      "C": "The award is invalid if the jury set punitive damages without a separate hearing for that phase.",
      "D": "The award stands, because rational basis review places no ceiling on damages."
    },
    "answer": "A",
    "explanation": "BMW v. Gore and State Farm v. Campbell treat a 1,000 to 1 ratio for modest misconduct as almost certainly unconstitutional. Juries do not have unlimited authority over punitive awards. Due process review here is about excessiveness, not the lack of a separate phase. Rational basis review of economic statutes does not govern review of punitive awards.",
    "id": 200
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A terminally ill patient claims a fundamental right to have a physician prescribe lethal medication. Under current federal constitutional law, which result is most likely?",
    "options": {
      "A": "The ban survives under rational basis review, because no fundamental right to assisted suicide is recognized.",
      "B": "The ban is subject to strict scrutiny, because medical decisions about one's own death are fundamental liberties.",
      "C": "The ban is invalid, because the right to refuse treatment necessarily includes assistance in dying.",
      "D": "The ban is invalid under the Ninth Amendment, which creates a right to control one's own death."
    },
    "answer": "A",
    "explanation": "Washington v. Glucksberg rejected a fundamental right to assisted suicide and upheld the ban under rational basis review. Not every medical decision is a fundamental right. The right to refuse treatment discussed in Cruzan is distinct from assistance in dying, which the Court has said rests on different history. The Ninth Amendment has not been treated as an independent source of such a right.",
    "id": 201
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A State requires all children to attend public schools and bans private schooling. A religious school sues. Which precedent most directly controls?",
    "options": {
      "A": "Prince v. Massachusetts, which permits the State to override parental choices about child welfare.",
      "B": "San Antonio v. Rodriguez, which held that education is not a fundamental right of children.",
      "C": "Pierce v. Society of Sisters, which protects parental authority to direct a child's education.",
      "D": "Jacobson v. Massachusetts, which defers to reasonable state measures protecting the community."
    },
    "answer": "C",
    "explanation": "Pierce struck down a compulsory public school law because it interfered with parental liberty to direct upbringing and education. Prince permitted child labor regulation and did not allow abolishing private schools. Rodriguez concerned school finance and equal protection, not parental choice of school. Jacobson involved public health vaccination and does not authorize eliminating private education.",
    "id": 202
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A police officer chasing a fleeing motorcyclist at high speed causes a fatal collision. The family sues for a substantive due process violation. What must they show?",
    "options": {
      "A": "That the officer was negligent in deciding to pursue the motorcycle through city streets.",
      "B": "That the officer acted with a purpose to cause harm unrelated to the legitimate goal of arrest.",
      "C": "That the officer was deliberately indifferent to the rider's safety during the pursuit.",
      "D": "That the officer used force that was objectively unreasonable under the circumstances."
    },
    "answer": "B",
    "explanation": "County of Sacramento v. Lewis holds that in rapidly unfolding chases only a purpose to harm unrelated to arrest shocks the conscience. Negligence is not enough for a due process deprivation. Deliberate indifference applies where officials have time to reflect, which a high speed chase lacks. Objective reasonableness is the Fourth Amendment standard for seizures and does not apply to an accidental collision outside a seizure.",
    "id": 203
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A fit mother limits her child's visits with grandparents. A judge orders weekly visits solely because he thinks more family time is good. Which analysis is strongest?",
    "options": {
      "A": "The order is valid if a court finds that visitation is in the child's best interest.",
      "B": "The order is valid because grandparents hold a fundamental right to visit their grandchildren.",
      "C": "The order is invalid because a court may not order visitation when a parent objects, whatever the reason.",
      "D": "The order likely violates due process by giving no special weight to the fit parent's decision."
    },
    "answer": "D",
    "explanation": "Troxel v. Granville holds that a fit parent's decision deserves special weight and a court may not override it merely because it prefers another result. A bare best interest finding was the problem in Troxel. Grandparents have no fundamental constitutional right to visitation. The plurality did not forbid all visitation orders over objection, so the absolute claim overstates the law.",
    "id": 204
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A court must decide whether a claimed right not yet recognized is fundamental. Under Glucksberg and Dobbs, which inquiry applies?",
    "options": {
      "A": "Whether a majority of current public opinion supports protecting the right today.",
      "B": "Whether the right is important enough to the individual's sense of personal dignity and identity to deserve protection.",
      "C": "Whether the right, carefully described, is deeply rooted in history and implicit in ordered liberty.",
      "D": "Whether the law restricting the right would survive the balancing test of Mathews v. Eldridge."
    },
    "answer": "C",
    "explanation": "Glucksberg requires careful description and a deeply rooted, ordered liberty showing, which Dobbs reaffirmed. Public opinion is not the constitutional measure. Importance to dignity alone is insufficient under the history based test, although dignity language appears in some opinions. Mathews balancing governs procedural safeguards, not the existence of substantive rights.",
    "id": 205
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A city makes it a crime for a grandmother to share her home with two grandchildren who are first cousins. She challenges the ordinance. What is her strongest authority?",
    "options": {
      "A": "Moore v. City of East Cleveland, protecting extended family living arrangements under due process.",
      "B": "Village of Belle Terre v. Boraas, striking restrictions on households that include unrelated persons.",
      "C": "Michael H. v. Gerald D., establishing a broad right of every relative to live together.",
      "D": "Zablocki v. Redhail, requiring strict review of all zoning rules that affect family life."
    },
    "answer": "A",
    "explanation": "Moore held that the extended family's choice to live together is protected and struck down such an ordinance. Belle Terre upheld, rather than struck, a restriction on households of unrelated persons. Michael H. rejected a biological father's claim and created no broad right for relatives. Zablocki concerned the right to marry, not zoning rules in general.",
    "id": 206
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A State makes private, consensual sexual conduct between adults a crime, citing only moral disapproval. Under current precedent, what result?",
    "options": {
      "A": "The law survives, because moral disapproval by the majority is a sufficient legitimate state interest.",
      "B": "The law survives under rational basis review, because no tradition protects the specific conduct.",
      "C": "The law is invalid if it discriminates between couples, but a neutral ban on this conduct survives.",
      "D": "The law is unconstitutional under Lawrence, which protects private consensual adult intimacy."
    },
    "answer": "D",
    "explanation": "Lawrence v. Texas held that the State may not criminalize private consensual adult conduct, and moral disapproval alone did not justify the law. The view that morality is always sufficient was the position of Bowers, which was overruled. The absence of a specific tradition was rejected as dispositive in Lawrence. The holding rested on liberty, so discrimination between couples is not required.",
    "id": 207
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A federal suit claims that police abused a suspect during an arrest by using excessive force. Which provision should govern the claim?",
    "options": {
      "A": "Substantive due process, because excessive force is conduct that by nature shocks the conscience.",
      "B": "The Fourth Amendment, because a specific provision addresses seizures and displaces general due process.",
      "C": "The Ninth Amendment, because freedom from police force is a retained right of the people.",
      "D": "Procedural due process, because the suspect was entitled to a hearing before force was used."
    },
    "answer": "B",
    "explanation": "Graham v. Connor holds that claims of excessive force during a seizure are analyzed under the Fourth Amendment's reasonableness standard. Substantive due process yields where a specific amendment applies. The Ninth Amendment is not used as the source of such claims. A predeprivation hearing is not feasible or required for force used during an arrest.",
    "id": 208
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A state agency learns that a child is being abused by a parent, fails to intervene, and the child is seriously injured. The child was never in state custody. Likely result?",
    "options": {
      "A": "No due process violation, because government generally has no duty to protect from private violence.",
      "B": "A violation, because the agency knew of the specific danger and therefore assumed a constitutional duty to act.",
      "C": "A violation, because the child's liberty interest creates an affirmative right to state rescue.",
      "D": "No violation, provided the agency can prove that the abuse was not foreseeable to its caseworkers."
    },
    "answer": "A",
    "explanation": "DeShaney held that knowledge of danger and failure to act do not create a duty where the State did not restrain the child. Knowledge alone does not establish custody or a special relationship. The clause is a limit on government power rather than a guarantee of rescue. Foreseeability is not the test for constitutional duty here.",
    "id": 209
  },
  {
    "domain": "individual_rights",
    "chapter": 21,
    "question": "A lawmaker asks whether a citizen has a fundamental right to have her noncitizen spouse admitted. Which statement accurately reflects current law?",
    "options": {
      "A": "The marriage right gives a citizen a fundamental interest in the spouse's admission to the country.",
      "B": "The question remains open, because the Supreme Court has not addressed visa denials affecting citizens' spouses at all.",
      "C": "No fundamental right to a spouse's admission is recognized, in light of congressional control over immigration.",
      "D": "The citizen has a right to a full trial on the spouse's eligibility before any visa denial."
    },
    "answer": "C",
    "explanation": "Department of State v. Muñoz held that there is no fundamental liberty interest in a noncitizen spouse's admission, noting the long history of congressional control. The general marriage right does not extend that far. The question is not open after Muñoz. With no protected interest, there is no entitlement to a trial on eligibility.",
    "id": 210
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A State bans all sale of contraceptives to married and unmarried adults. A pharmacist challenges it. Which authority is most directly on point?",
    "options": {
      "A": "Dobbs, which held that the Constitution protects no decision concerning reproduction.",
      "B": "Buck v. Bell, which permits the State to restrict procreation decisions for health reasons.",
      "C": "Washington v. Glucksberg, which held that no unenumerated rights may be recognized at all.",
      "D": "Griswold, Eisenstadt, and Carey, which remain law and protect access to contraception."
    },
    "answer": "D",
    "explanation": "Griswold, Eisenstadt, and Carey protect the use and distribution of contraceptives and have not been overruled. Dobbs expressly limited its holding to abortion. Buck upheld a sterilization law and does not authorize a contraceptive ban. Glucksberg provides a method for identifying rights and does not say that no unenumerated rights exist.",
    "id": 211
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "After Dobbs, a State bans most abortions after 6 weeks. A provider sues only under the federal due process right to abortion. What result?",
    "options": {
      "A": "The ban is invalid, because it imposes an undue burden before fetal viability under Casey.",
      "B": "The claim fails, because there is no federal constitutional right and rational basis review applies.",
      "C": "The ban is subject to strict scrutiny, because abortion affects a fundamental liberty interest.",
      "D": "The claim succeeds if the law lacks an exception for the patient's life."
    },
    "answer": "B",
    "explanation": "Dobbs held that the Constitution confers no right to abortion, so a due process challenge faces rational basis review. The undue burden standard of Casey was overruled. Strict scrutiny requires a fundamental right, which Dobbs denied. A life exception may matter under statutes, but the federal abortion right claim fails regardless of that drafting detail.",
    "id": 212
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A group of doctors who neither prescribe nor use a drug challenge a federal agency's approval of it. What is the most likely result?",
    "options": {
      "A": "The case proceeds, because doctors have standing to challenge any drug they morally oppose.",
      "B": "The case is dismissed, because federal drug approval decisions are committed to agency discretion and escape review.",
      "C": "The case is dismissed for lack of Article III standing, as in the Hippocratic Medicine case.",
      "D": "The case proceeds, because the public has a generalized interest in safe medicine."
    },
    "answer": "C",
    "explanation": "FDA v. Alliance for Hippocratic Medicine held that such doctors lacked standing because their asserted harms were speculative. Moral opposition is not a concrete injury. Drug approvals are not categorically unreviewable. A generalized public interest does not satisfy standing.",
    "id": 213
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A state law requires an unmarried father who has raised his children for years to be treated as a legal stranger upon the mother's death. What is his strongest claim?",
    "options": {
      "A": "Stanley v. Illinois, requiring a fitness hearing before such a father loses his children.",
      "B": "Michael H. v. Gerald D., protecting every biological father regardless of his relationship.",
      "C": "Lehr v. Robertson, holding that a biological tie by itself secures full parental rights for a father.",
      "D": "Troxel v. Granville, giving grandparents priority over a surviving parent in custody."
    },
    "answer": "A",
    "explanation": "Stanley holds that an involved unmarried father is entitled to a hearing on fitness before his children are removed. Michael H. rejected a biological father's claim against a marital presumption. Lehr held that biology without a developed relationship gives limited protection. Troxel protected a fit parent against a visitation order, not grandparent priority.",
    "id": 214
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A State seeks to terminate a mother's parental rights and applies a preponderance of the evidence standard. She argues due process. Likely result?",
    "options": {
      "A": "The standard is valid, because termination is an ordinary civil matter like a contract dispute.",
      "B": "The standard is valid if the state court provided her with a written statement of reasons.",
      "C": "The standard is invalid, because proof beyond a reasonable doubt is constitutionally required.",
      "D": "The standard is invalid, because at least clear and convincing evidence is required."
    },
    "answer": "D",
    "explanation": "Santosky v. Kramer requires clear and convincing evidence before parental rights may be permanently ended. Treating termination like an ordinary civil suit ignores the fundamental interest at stake. A statement of reasons does not cure an inadequate standard of proof. The Court did not require proof beyond a reasonable doubt.",
    "id": 215
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A county clerk refuses to issue a marriage license to a same sex couple and argues Obergefell no longer binds after Dobbs. Which response is correct?",
    "options": {
      "A": "Obergefell remains binding law, and lower officials may not treat it as overruled.",
      "B": "Obergefell was overruled implicitly, because Dobbs rejected every unenumerated right.",
      "C": "Obergefell binds officials in those States whose legislatures have separately codified the ruling.",
      "D": "Obergefell now governs recognition of existing marriages but no longer governs the licensing of new ones."
    },
    "answer": "A",
    "explanation": "Obergefell has not been overruled, and the Dobbs majority said it did not cast doubt on non abortion precedents. Dobbs did not reject every unenumerated right. Obergefell binds every State without state codification. The decision requires licensing as well as recognition.",
    "id": 216
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A State prosecutes a married couple for using contraception in their home. Which statement best reflects current law?",
    "options": {
      "A": "The prosecution is valid if the legislature concluded that higher birth rates serve the public.",
      "B": "The prosecution violates the protected liberty recognized in Griswold, which Dobbs did not overrule.",
      "C": "The prosecution is valid because the privacy theory behind earlier cases was since rejected.",
      "D": "The prosecution is invalid for the separate reason that it violates the Fourth Amendment's warrant requirement."
    },
    "answer": "B",
    "explanation": "Griswold protects a married couple's use of contraception and remains law. A legislative preference for more births cannot override the holding. The claim that privacy was rejected is incorrect, since Dobbs did not overrule Griswold. The defect is substantive, not merely a matter of warrants.",
    "id": 217
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A State funds prenatal care and childbirth but not elective abortion. A patient argues this is unconstitutional. Under the pre Dobbs funding cases and current law, what result?",
    "options": {
      "A": "The funding rule is invalid, because government must fund any lawful reproductive choice.",
      "B": "The rule is subject to strict scrutiny because it favors childbirth over another option.",
      "C": "The rule is valid, since government need not subsidize the exercise of a liberty.",
      "D": "The rule is valid if the State also forbids private insurance coverage of the procedure."
    },
    "answer": "C",
    "explanation": "Maher and Harris v. McRae held that government need not fund abortion even while funding childbirth, and after Dobbs there is no federal abortion right. Government has no general duty to fund choices. Favoring childbirth is not a suspect classification requiring strict scrutiny. No restriction on private insurance is required.",
    "id": 218
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A State requires married persons to obtain a court's permission to marry again if they owe child support. Under due process, how will it be reviewed?",
    "options": {
      "A": "Under rational basis, because marriage is a privilege a State may condition as it chooses.",
      "B": "Under strict scrutiny if the support debt is owed to a government agency, and rational basis if not.",
      "C": "Under no scrutiny, because enforcing child support is exempt from constitutional review.",
      "D": "Under close scrutiny, since the law directly and substantially interferes with the right to marry."
    },
    "answer": "D",
    "explanation": "Zablocki v. Redhail applied critical examination to a law directly and substantially interfering with marriage and struck it down. Marriage is not a mere privilege. The nature of the creditor does not determine the standard. Child support enforcement is not exempt from review, though the State may collect support through other means.",
    "id": 219
  },
  {
    "domain": "individual_rights",
    "chapter": 22,
    "question": "A State makes it a crime to mail abortion medication to its residents from another State. Which statement is most accurate?",
    "options": {
      "A": "The law is certainly invalid, because Dobbs protects medication sent across state lines.",
      "B": "The question raises unsettled issues of federalism, preemption, and extraterritorial reach.",
      "C": "The law is certainly valid, because state power over abortion now has no external limits.",
      "D": "The law is reviewed under strict scrutiny, because drug distribution is a fundamental right."
    },
    "answer": "B",
    "explanation": "Interstate application of abortion laws involves federal drug law, the dormant Commerce Clause, full faith and credit, and due process, and the Supreme Court has not resolved them. Dobbs did not protect mailing medication. State power has external limits under the Constitution and federal law. No fundamental right to distribute drugs has been recognized.",
    "id": 220
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A county charges a 5 dollar fee to vote in county elections. A resident who can pay challenges it. What result?",
    "options": {
      "A": "The fee is valid, because it is small and applies equally to everyone who votes.",
      "B": "The fee violates equal protection, because payment is unrelated to voter qualifications.",
      "C": "The fee is valid unless the resident proves that she actually cannot afford to pay it.",
      "D": "The fee violates the Twenty-Fourth Amendment, which reaches every local election."
    },
    "answer": "B",
    "explanation": "Harper held that making payment of a fee a condition of voting violates equal protection, regardless of the amount or the voter's means. Equal application does not save a wealth condition. Proof of inability to pay is not required. The Twenty-Fourth Amendment covers federal elections, not every local election.",
    "id": 221
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A State requires 1 year of residency before a new arrival may vote. A recently arrived citizen sues. Which analysis is most likely?",
    "options": {
      "A": "The rule is valid, because a State may set any residency period it considers administratively useful.",
      "B": "The rule is reviewed under rational basis, because residency is a traditional voter qualification.",
      "C": "The rule fails strict scrutiny, since so long a wait is not necessary.",
      "D": "The rule is invalid because States may not require residency of any kind for voting."
    },
    "answer": "C",
    "explanation": "Dunn v. Blumstein struck down a 1 year durational requirement, finding it unnecessary to prevent fraud or ensure informed voting. States do not have unlimited discretion. Long durational rules receive strict scrutiny rather than rational basis. Bona fide residency requirements and short registration cutoffs remain permissible.",
    "id": 222
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A State imposes a modest but nondiscriminatory rule requiring voters to vote at their assigned precinct. What framework governs a challenge?",
    "options": {
      "A": "Weigh the burden against the State's interests, deferring to reasonable, nondiscriminatory rules.",
      "B": "Apply strict scrutiny, because any election regulation burdens a fundamental constitutional right.",
      "C": "Treat the rule as a political question, because election administration belongs to legislatures.",
      "D": "Apply the Gingles preconditions, because all voting regulations are tested as dilution claims."
    },
    "answer": "A",
    "explanation": "Anderson-Burdick balances the burden against the State's interests, with deference for reasonable nondiscriminatory rules. Not every regulation receives strict scrutiny. Election regulation is justiciable, unlike partisan gerrymandering. Gingles applies to vote dilution claims under Section 2, not every administrative rule.",
    "id": 223
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A federal plaintiff alleges that a congressional map was drawn to give one party an advantage and seeks to have it struck down. What result?",
    "options": {
      "A": "The court applies strict scrutiny because party affiliation is a suspect classification under equal protection.",
      "B": "The court applies the undue burden test to each district to assess partisan balance.",
      "C": "The court may strike the map if the advantage exceeds 7 percent of expected seats.",
      "D": "The federal court dismisses the claim as a political question under Rucho."
    },
    "answer": "D",
    "explanation": "Rucho v. Common Cause held that partisan gerrymandering claims are nonjusticiable in federal court. Party is not a suspect classification. The undue burden test was never a districting standard. No numerical partisan threshold has been adopted by the Court.",
    "id": 224
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A legislature draws a district with race as the predominant consideration and claims the Voting Rights Act required it. After Callais, what must the State show?",
    "options": {
      "A": "That the Act in fact required the district, satisfying strict scrutiny.",
      "B": "That any map improving minority representation automatically serves a compelling state interest.",
      "C": "That race was merely one factor among many, which makes rational basis review apply.",
      "D": "That the district matches the statewide racial proportion of the population exactly."
    },
    "answer": "A",
    "explanation": "Callais held that where the Act did not require the district, compliance could not justify predominant use of race. Improving representation alone is not automatically compelling. Saying race was one factor contradicts the premise that it predominated. Proportionality is not required and is not the test.",
    "id": 225
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A State pays new residents lower welfare benefits during their first year. A newcomer sues. Which authority is strongest?",
    "options": {
      "A": "Sosna v. Iowa, which forbids any durational rule that affects benefits to new residents.",
      "B": "Martinez v. Bynum, which strikes down residency rules for receiving state services.",
      "C": "Kent v. Dulles, which protects movement abroad from unreasonable passport restrictions.",
      "D": "Saenz v. Roe, which protects new citizens' right to be treated like other state residents."
    },
    "answer": "D",
    "explanation": "Saenz v. Roe struck down a benefit limit for new residents under the Privileges or Immunities Clause. Sosna upheld a divorce residency rule rather than forbidding durational rules. Martinez upheld a bona fide residence requirement for schools. Kent concerned international travel and passport authority.",
    "id": 226
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A State requires all indigent people to pay a 100 dollar filing fee to obtain a divorce, with no waiver. An indigent spouse challenges it. Likely result?",
    "options": {
      "A": "The fee is valid, because civil litigants have no constitutional right to use the courts without cost.",
      "B": "The fee is invalid if the spouse shows the marriage has broken down irretrievably.",
      "C": "The fee violates due process, since courts alone can end a marriage.",
      "D": "The fee is valid under United States v. Kras, which approved filing fees generally."
    },
    "answer": "C",
    "explanation": "Boddie v. Connecticut held that due process forbids denying indigent persons access to divorce courts solely for inability to pay. The general absence of free civil litigation does not apply where a fundamental interest and a state monopoly combine. Marital unhappiness is irrelevant to the constitutional question. Kras concerned bankruptcy and did not approve all filing fees.",
    "id": 227
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "An inmate claims that a prison library is inadequate but cannot identify any claim he was prevented from bringing. What result?",
    "options": {
      "A": "He wins, because every prisoner has a free standing right to a complete law library.",
      "B": "He loses, because he must show actual injury to a nonfrivolous legal claim.",
      "C": "He wins, because the library's inadequacy itself violates the Petition Clause.",
      "D": "He loses, because prisoners have no right of access to the courts at all."
    },
    "answer": "B",
    "explanation": "Lewis v. Casey requires actual injury to a nonfrivolous claim concerning the conviction or conditions. There is no free standing right to a particular library. An abstract inadequacy does not establish a violation. Prisoners do have a right of access, as Bounds recognized.",
    "id": 228
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A state court orders a change to voting procedures that the legislature enacted, relying on the state constitution. The legislature says the Elections Clause bars this. Under Moore v. Harper, what result?",
    "options": {
      "A": "State courts may not review laws governing federal elections under their state constitutions at all.",
      "B": "State courts have unlimited power to rewrite federal election rules whenever they choose.",
      "C": "Ordinary state judicial review is permitted, subject to limits against exceeding its normal bounds.",
      "D": "The question is a political question that neither state nor federal courts may decide."
    },
    "answer": "C",
    "explanation": "Moore v. Harper rejected the independent state legislature theory while noting that state courts may not transgress the ordinary bounds of judicial review. A total bar on state court review was rejected. State courts do not have unlimited power. The question is justiciable.",
    "id": 229
  },
  {
    "domain": "individual_rights",
    "chapter": 23,
    "question": "A State disenfranchises people convicted of felonies. A challenger argues this is unconstitutional on its face. Likely result?",
    "options": {
      "A": "The law is facially invalid, because strict scrutiny applies to any denial of the right to vote.",
      "B": "The law is facially invalid unless the State restores voting rights to people immediately upon release from custody.",
      "C": "The law is facially invalid because the Twenty-Fourth Amendment bars any condition on casting a ballot.",
      "D": "The law is generally valid, since the Fourteenth Amendment contemplates disenfranchisement for crime."
    },
    "answer": "D",
    "explanation": "Richardson v. Ramirez relied on Section 2 of the Fourteenth Amendment to uphold felony disenfranchisement. Strict scrutiny does not apply to this category. Restoration after release is not constitutionally required. The Twenty-Fourth Amendment reaches only poll taxes and other taxes in federal elections.",
    "id": 230
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A city bans possession of handguns in the home. A resident sues. What is the most likely result?",
    "options": {
      "A": "The ban is valid, because the Second Amendment protects a right tied to militia service.",
      "B": "The ban is valid if the city shows handguns cause a large share of violent crime.",
      "C": "The ban is unconstitutional, because handguns are a common arm chosen for self defense at home.",
      "D": "The ban is valid because the Second Amendment does not apply to city governments."
    },
    "answer": "C",
    "explanation": "Heller and McDonald invalidate handgun bans, because handguns are the common self defense arm and the right applies to local governments. The militia only reading was rejected in Heller. A showing of crime levels cannot justify a ban through balancing after Bruen. The right applies to States and localities under McDonald.",
    "id": 231
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A State requires applicants to show a special need beyond ordinary self defense before obtaining a permit to carry a handgun. What result under Bruen?",
    "options": {
      "A": "The requirement is valid under intermediate scrutiny because public safety is important.",
      "B": "The requirement is valid because the right to bear arms is confined to the home.",
      "C": "The requirement is invalid because the Amendment forbids licensing of public carry.",
      "D": "The requirement is unconstitutional because it lacks historical support."
    },
    "answer": "D",
    "explanation": "Bruen struck down New York's proper cause requirement as inconsistent with historical tradition. Means end scrutiny such as intermediate scrutiny was rejected. The right includes public carry. Objective shall issue licensing remains permissible, so not all licensing is forbidden.",
    "id": 232
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "Under the current framework, a law regulates conduct within the Amendment's plain text. What must the government show?",
    "options": {
      "A": "That the law fits the Nation's historical tradition of firearm regulation.",
      "B": "That the law is narrowly tailored to serve a compelling governmental interest in present conditions.",
      "C": "That the law is substantially related to an important interest in public safety.",
      "D": "That a rational legislator could believe the law would reduce gun violence."
    },
    "answer": "A",
    "explanation": "Bruen requires the government to show consistency with historical tradition once the text covers the conduct. Strict scrutiny is not the test. Intermediate scrutiny was the method lower courts used before Bruen. Rational basis is inapplicable to a specific constitutional right.",
    "id": 233
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A federal law disarms a person subject to a court order finding that he poses a credible threat to a partner. He challenges it. What result?",
    "options": {
      "A": "The law fails, because the government has no identical founding era statute disarming abusers.",
      "B": "The law is upheld, because history supports temporarily disarming people who pose credible threats.",
      "C": "The law fails, because domestic violence is a new problem unknown at the founding.",
      "D": "The law is upheld, because persons subject to restraining orders are not among the people."
    },
    "answer": "B",
    "explanation": "Rahimi upheld the law by analogy to surety and going armed laws. A historical twin is not required. Domestic violence existed at the founding, and the principle of disarming dangerous persons applied. Rahimi did not hold that such persons fall outside the people.",
    "id": 234
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A man admits regular marijuana use and is charged under the federal ban on gun possession by drug users, with no other evidence of danger. After Hemani, what result?",
    "options": {
      "A": "The charge stands, because any drug user is automatically dangerous under the Amendment.",
      "B": "The charge fails, because Congress lacks power to disarm any person on account of using an intoxicant.",
      "C": "The charge stands, because historical drunkard laws support disarming all regular users.",
      "D": "The charge likely fails, because admitted use alone does not justify disarming him."
    },
    "answer": "D",
    "explanation": "Hemani held that the government could not prosecute based solely on admitted use, without additional evidence. The Court did not hold that every user is dangerous. It did not say Congress may never disarm intoxicated or dangerous persons. The Court rejected the analogy to habitual drunkard laws as too different.",
    "id": 235
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A State bars licensed carriers from entering any store open to the public unless the owner gives express permission. What result under Wolford?",
    "options": {
      "A": "The law is upheld, because property owners' right to exclude settles the question.",
      "B": "The law is unconstitutional, because the State lacked a supporting tradition of regulation.",
      "C": "The law is upheld, because private businesses are sensitive places by their nature.",
      "D": "The law is unconstitutional because property owners may no longer exclude firearms."
    },
    "answer": "B",
    "explanation": "Wolford held that Hawaii's default rule violated the Second Amendment for lack of historical support. Owners may still exclude guns, so the property right does not validate the state's presumption. Ordinary businesses were not treated as sensitive places. The decision did not take away owners' power to exclude.",
    "id": 236
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A government argues that a new electronic weapon is outside the Amendment because it did not exist in 1791. Which response is correct?",
    "options": {
      "A": "The government is correct, because protected arms are those the framers knew.",
      "B": "The government is correct unless Congress has approved the weapon for civilian use.",
      "C": "The government is wrong, because the Amendment extends to modern arms bearing on its purpose.",
      "D": "The government is wrong, because any weapon sold lawfully in some State is automatically protected."
    },
    "answer": "C",
    "explanation": "Heller and Caetano reject confining the right to founding era arms. Congressional approval does not determine constitutional coverage. Lawful sale in one State does not settle coverage, since dangerous and unusual weapons may be restricted.",
    "id": 237
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A law forbids carrying firearms inside courthouses. A challenger argues the government must show a compelling interest. What is the best answer?",
    "options": {
      "A": "Courts may uphold restrictions on sensitive places that fit historical tradition.",
      "B": "The law must pass strict scrutiny, because it burdens a fundamental constitutional right.",
      "C": "The law is unconstitutional, because the right to carry extends to every public place.",
      "D": "The law is valid if the government proves with current data that it has reduced crime inside courthouses."
    },
    "answer": "A",
    "explanation": "Heller and Bruen recognized sensitive places such as government buildings, evaluated through historical tradition. Strict scrutiny is not used. The right does not reach every location. Empirical crime reduction is not required under the history based test.",
    "id": 238
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A facial challenge attacks a firearm regulation. Under Rahimi, what must the challenger generally show?",
    "options": {
      "A": "That the law has at least one unconstitutional application to some person.",
      "B": "That no set of circumstances exists under which the law would be valid.",
      "C": "That the law was enacted by a legislature hostile to gun ownership generally.",
      "D": "That the law burdens the right more than the least restrictive alternative would."
    },
    "answer": "B",
    "explanation": "Rahimi stated that a facial challenge requires showing that no application is valid, so the government can defeat it by showing a valid application. One invalid application is enough only for an as applied claim by that person. Legislative hostility is not the test. Least restrictive means analysis is not part of the framework.",
    "id": 239
  },
  {
    "domain": "individual_rights",
    "chapter": 24,
    "question": "A court considers a ban on a commonly owned type of firearm. Which statement is most accurate today?",
    "options": {
      "A": "The Supreme Court has held that all semiautomatic rifle bans are constitutional.",
      "B": "The Supreme Court has held that all semiautomatic rifle bans are unconstitutional.",
      "C": "Intermediate scrutiny with interest balancing is the governing test for restrictions on particular types of weapons.",
      "D": "The question remains undecided by the Supreme Court and depends on common use and history."
    },
    "answer": "D",
    "explanation": "The Court had not decided rifle bans as of late 2026, although it has heard argument on the issue. Neither a blanket approval nor a blanket invalidation has been announced. Interest balancing was rejected in Bruen, so the analysis turns on text, common use, and historical tradition.",
    "id": 240
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A city permits food trucks that have operated for at least 5 years to stay downtown but bars newer trucks. Is the rule constitutional?",
    "options": {
      "A": "No, because favoring older businesses over newer ones requires a compelling government interest.",
      "B": "No, because economic rights are fundamental and the city must use the least restrictive means.",
      "C": "Yes, because the city may rationally protect reliance interests and address congestion one step at a time.",
      "D": "Yes, because courts lack any power to review classifications that affect commercial activity."
    },
    "answer": "C",
    "explanation": "The rule classifies by length of operation, an ordinary economic line reviewed for a rational basis, and protecting settled expectations while phasing in limits is legitimate, as in the pushcart vendor case. Saying favoring established firms demands a compelling interest applies strict scrutiny to an economic classification. Treating economic rights as fundamental revives a discarded approach. Claiming courts lack any power to review commercial classifications overstates deference, since the rational basis test still applies.",
    "id": 241
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A state requires only optometrists, not opticians, to adjust prescription lenses. An optician argues the line is poorly drawn. What is the likely result?",
    "options": {
      "A": "The optician wins, because the state failed to show by trial evidence that opticians perform the work badly.",
      "B": "The state wins, because a legislature could rationally believe that an eye exam protects public health.",
      "C": "The optician wins, because the statute is underinclusive and leaves other eyewear sellers unregulated.",
      "D": "The state wins if the legislature recorded formal findings explaining the reasons for the distinction."
    },
    "answer": "B",
    "explanation": "Under the deferential test, a conceivable health rationale is enough, and the legislature may move one step at a time. Requiring evidentiary proof that opticians work badly shifts the burden to the government, which rational basis review does not do. Underinclusiveness alone does not defeat an economic regulation. Demanding recorded findings misstates the rule that the government need not articulate its actual reasons at the time of enactment.",
    "id": 242
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A town requires a special permit for a home serving adults with intellectual disabilities but not for boarding houses of similar size. Neighbors voiced fear. What is the strongest analysis?",
    "options": {
      "A": "Intellectual disability is a quasi-suspect class, so the town must show an exceedingly persuasive justification.",
      "B": "The town wins automatically, because zoning decisions are reviewed under no meaningful standard at all.",
      "C": "The permit is invalid because neighborhood fear qualifies as a compelling interest that the town poorly tailored.",
      "D": "The permit likely fails rational basis review because neighbors' negative attitudes cannot justify the difference."
    },
    "answer": "D",
    "explanation": "The Court declined to treat intellectual disability as quasi-suspect but still struck down a similar permit requirement because private fears and unexplained distinctions could not supply a rational basis. Calling the class quasi-suspect contradicts that refusal. Saying zoning gets no review at all ignores that the clause still forbids arbitrary lines. Describing neighborhood fear as a compelling interest is backwards, because bare prejudice is not even legitimate.",
    "id": 243
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A legislature excludes households of unrelated persons from a benefit, and sponsors said they wanted to punish communes. Which statement is most accurate?",
    "options": {
      "A": "A bare wish to harm an unpopular group is illegitimate, so it cannot justify the law.",
      "B": "Legislative motive is irrelevant under rational basis review, so the sponsors' statements cannot matter.",
      "C": "The exclusion triggers strict scrutiny because unrelated persons form a discrete and insular minority.",
      "D": "The exclusion survives because government may deny benefits to any group for any reason it chooses."
    },
    "answer": "A",
    "explanation": "The food stamp decision held that a bare desire to harm a politically unpopular group is not legitimate, and the court would also test whether any other rational reason fits the line. Saying motive is irrelevant ignores that animus can defeat a law when no legitimate basis plausibly explains it. Treating unrelated household members as a suspect class has no support in precedent. Claiming that benefits may be denied for any reason overlooks that equal protection still requires a legitimate purpose.",
    "id": 244
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A state police force requires retirement at 50. A healthy officer sues. Which standard applies, and with what likely result?",
    "options": {
      "A": "Intermediate scrutiny applies because age is a trait every person acquires, so the officer probably wins.",
      "B": "Strict scrutiny applies because public employment is a fundamental right, so the officer probably wins.",
      "C": "Rational basis applies, and the state may use age as a rough proxy for physical fitness.",
      "D": "Rational basis applies, but the state must give each officer an individualized fitness assessment first."
    },
    "answer": "C",
    "explanation": "Age is not a suspect classification and government employment is not a fundamental right, so an overinclusive retirement age is permissible if it rationally relates to fitness. Intermediate scrutiny misreads the refusal to elevate age. Calling public employment fundamental misstates the doctrine. Requiring individualized testing would reject the principle that rational classifications may rest on imperfect generalizations.",
    "id": 245
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A county assessor, contrary to state law requiring uniform current value assessment, values newly sold land far above comparable unsold land for decades. What result is most likely?",
    "options": {
      "A": "The county wins because tax classifications are nonjusticiable matters left to the political branches.",
      "B": "The county wins because the state could have adopted an acquisition value system, so intent is irrelevant.",
      "C": "The owners win if they prove that the assessor acted from racial animus against them.",
      "D": "The owners win because no plausible state policy explains the disparity that the assessor created."
    },
    "answer": "D",
    "explanation": "Where state law itself demands uniformity, an assessor's gross disparity has no legitimate policy to support it, as the West Virginia coal company case held. Tax classifications are justiciable even though deferential. Relying on a hypothetical acquisition value system fails because the state had chosen a different rule, unlike the California tax limitation that the Court upheld. Requiring racial animus confuses this claim with race discrimination doctrine.",
    "id": 246
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A village demands a 33-foot easement from one homeowner but 15 feet from every similar owner, with no explanation. Which claim fits?",
    "options": {
      "A": "A procedural due process claim, because the owner was not given a hearing before the demand.",
      "B": "A class of one equal protection claim alleging intentional different treatment without a rational basis.",
      "C": "A selective prosecution claim requiring proof that the owner belongs to a racial minority group.",
      "D": "A claim that fails because equal protection protects classes of people and not single persons."
    },
    "answer": "B",
    "explanation": "The Court has recognized that a single person may sue when intentionally treated differently from similarly situated others without rational justification. A hearing claim addresses process, not differential treatment, and the facts allege the latter. Selective prosecution concerns criminal charging and is not the right framework for an easement demand. Saying the clause protects only groups contradicts the text's reference to any person and the class of one decision.",
    "id": 247
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A public agency fires one employee for arriving late while keeping others who were also late. The employee brings a class of one claim. What result?",
    "options": {
      "A": "The claim fails because the theory does not reach discretionary public employment decisions.",
      "B": "The claim succeeds if the employee shows that any coworker who was late kept a job.",
      "C": "The claim succeeds because public employees hold a fundamental right to equal workplace discipline.",
      "D": "The claim fails because government employees have waived equal protection rights by accepting jobs."
    },
    "answer": "A",
    "explanation": "The Oregon agriculture department case held that class of one theory is unavailable in public employment, where individualized judgment is inherent. Proof that a coworker was spared does not revive a theory the Court has rejected in this setting. No fundamental right to equal discipline exists. Public employees do not waive equal protection, and they may still challenge discrimination based on race, sex or other protected classes.",
    "id": 248
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A statute forbids plastic milk jugs but allows paperboard cartons. Challengers present strong studies that plastic is environmentally better. How should a court rule?",
    "options": {
      "A": "Strike down the statute because the challengers' evidence outweighs the legislature's environmental predictions.",
      "B": "Strike down the statute because the legislature failed to hold hearings on the scientific evidence.",
      "C": "Uphold the statute if the question was at least debatable and the legislature could reasonably believe it.",
      "D": "Uphold the statute if the state proves that paperboard cartons are in fact better for nature."
    },
    "answer": "C",
    "explanation": "Under rational basis review, a court does not reweigh debatable empirical questions, and a legislature may rest on reasonable prediction. Weighing the studies against legislative judgment turns the court into a fact finder over policy. No hearing requirement exists for the statute to be valid. Demanding proof that cartons are superior places the burden on the state, which the doctrine puts on the challenger.",
    "id": 249
  },
  {
    "domain": "equal_protection",
    "chapter": 25,
    "question": "A state amendment bars all local protections from discrimination for one group identified by sexual orientation. Which conclusion is best supported?",
    "options": {
      "A": "It survives because states may withdraw any protection that they were not constitutionally required to give.",
      "B": "It is reviewed under the Free Exercise Clause because it concerns matters of private conscience.",
      "C": "It survives unless the group proves a fundamental right to be protected from private discrimination.",
      "D": "It likely fails because its breadth is so unrelated to stated reasons that animus seems its explanation."
    },
    "answer": "D",
    "explanation": "The Colorado amendment case held that singling out a group and denying it protection across the board bore no rational relation to legitimate interests. A state's freedom to decline protection does not permit it to impose a unique disability on one group. The Free Exercise Clause is not the framework for an equal protection challenge to this amendment. No fundamental right to be free of private discrimination is needed, because the targeting itself is the defect.",
    "id": 250
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A police department's written exam screens out minority applicants at a much higher rate. No evidence shows intent to discriminate. What result under the Equal Protection Clause?",
    "options": {
      "A": "The exam is invalid because a significant disparate impact alone triggers strict scrutiny of the test.",
      "B": "The exam is valid if it survives rational basis, since impact alone does not show discriminatory purpose.",
      "C": "The exam is valid if the department proves it predicts job performance with scientific precision.",
      "D": "The exam is invalid because employers are barred from using tests that burden any racial group."
    },
    "answer": "B",
    "explanation": "Without discriminatory purpose a facially neutral rule receives ordinary review, although statutes such as Title VII may impose different requirements. Saying impact alone triggers strict scrutiny is exactly the theory rejected for the District of Columbia police test. Demanding precise scientific validation borrows from employment statutes, not the Constitution. A flat ban on tests with disparate effects has no basis in constitutional doctrine.",
    "id": 251
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A city rezones land days after residents complain that a proposed project would bring minority tenants, skipping its usual planning review. What should a court consider?",
    "options": {
      "A": "The statistical impact alone, because statements and procedures are irrelevant to proving government purpose.",
      "B": "Whether race was the sole motive, because mixed motives defeat any claim of intentional discrimination.",
      "C": "The sequence of events, procedural departures and statements, to decide whether race was a motivating factor.",
      "D": "Whether the city announced race as its reason, since purpose must appear on the face of the decision."
    },
    "answer": "C",
    "explanation": "The Arlington Heights factors invite circumstantial and direct evidence, including departures from normal procedure and the historical sequence, and race need only be a motivating factor. Ignoring statements and procedures contradicts that method. Requiring race to be the sole motive is wrong because a motivating factor suffices before the burden shifts. Demanding an announced racial reason would let officials escape review by staying silent.",
    "id": 252
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A plaintiff proves that race was a motivating factor in a permit denial. The town shows it would have denied the permit anyway. What result?",
    "options": {
      "A": "The town can prevail because the same decision would have been made without the discriminatory purpose.",
      "B": "The town loses automatically because any proof of racial motive makes the action unconstitutional.",
      "C": "The plaintiff wins because the town must prove that race played no role whatsoever in its deliberations.",
      "D": "The town can prevail by showing a compelling interest that the denial was narrowly tailored to."
    },
    "answer": "A",
    "explanation": "After a plaintiff shows a discriminatory motivating factor, the burden shifts to the government to show the same outcome would have resulted without it, and if it does, the plaintiff cannot attribute the injury to the improper motive. Automatic liability ignores this burden shifting. Requiring proof that race played no role at all is a different and stricter rule. Applying strict scrutiny skips the causation step.",
    "id": 253
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A legislature adopts a veterans preference, knowing it will exclude nearly all women from senior jobs. Which statement best describes the law?",
    "options": {
      "A": "Foreseeing the effect proves purpose, so the preference must satisfy intermediate scrutiny.",
      "B": "The preference is facially a sex classification because veterans are predominantly men.",
      "C": "The preference is invalid because legislatures may not adopt rules with a known disparate effect.",
      "D": "Awareness of the effect is not enough; the law must have been chosen because of it."
    },
    "answer": "D",
    "explanation": "Discriminatory purpose means selecting a course of action because of, not merely in spite of, its adverse effects, as the Massachusetts civil service case held. Treating foresight as proof of purpose collapses that distinction. A preference based on veteran status does not classify by sex on its face. A ban on any foreseeable disparity would be an effects test the Court has rejected.",
    "id": 254
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A state bans marriages between people of different races, punishing each spouse equally. The state argues equal application makes it lawful. Which response is correct?",
    "options": {
      "A": "Equal application removes any racial classification, so the law receives rational basis review.",
      "B": "The law classifies by race and cannot survive strict scrutiny despite its symmetrical penalties.",
      "C": "The law is valid unless a plaintiff proves disparate impact on one racial group in enforcement.",
      "D": "The law raises a due process question because marriage is not covered by equal protection."
    },
    "answer": "B",
    "explanation": "The Virginia marriage case held that a racial classification is not cured by applying it to each race alike, and it could be justified by no purpose other than invidious discrimination. Saying symmetry removes the classification repeats the rejected argument. Proof of disparate impact is unnecessary when the law classifies on its face. The Court decided the case on both equal protection and due process, so limiting it to due process is wrong.",
    "id": 255
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A family court transfers custody because the parent's new spouse is of another race and the child may face social prejudice. What result on appeal?",
    "options": {
      "A": "Affirm, because protecting a child's welfare is a compelling interest that justifies any consideration of race.",
      "B": "Affirm, because private prejudice is real and family courts must weigh every practical consequence.",
      "C": "Reverse, because the law may not directly or indirectly give effect to private racial bias.",
      "D": "Reverse if the child can show that the new household in fact caused measurable harm."
    },
    "answer": "C",
    "explanation": "The Court held unanimously that private biases, however real, cannot justify removing a child from a parent's custody. Calling child welfare a compelling interest that justifies any use of race misses narrow tailoring and the refusal to act on bias. Weighing prejudice because it is real is the very reasoning the Court rejected. Requiring proof of measurable harm from the marriage would still allow the bias to decide.",
    "id": 256
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A district has desegregated in good faith for years and removed vestiges to the extent practicable, but neighborhoods have since resegregated privately. May the court end its decree?",
    "options": {
      "A": "Yes, supervision may end once good faith compliance and practicable elimination of vestiges are shown.",
      "B": "No, the decree must remain until every school mirrors the district's overall racial composition.",
      "C": "No, courts lack authority to dissolve desegregation decrees once a violation has been found.",
      "D": "Yes, but if the district first busses students into suburban systems to restore racial balance."
    },
    "answer": "A",
    "explanation": "The Oklahoma City case allows dissolution when the district has complied in good faith and eliminated vestiges to the extent practicable, and private demographic change is not itself a violation. Racial mirroring is not a constitutional requirement. Decrees are temporary remedies and can end. Interdistrict busing would violate the limit on reaching districts that committed no violation.",
    "id": 257
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A federal judge orders suburban districts that committed no violation to exchange students with a segregated city district. Which objection is strongest?",
    "options": {
      "A": "Busing is unconstitutional as a remedy in every circumstance under the Equal Protection Clause.",
      "B": "School segregation is a political question that courts have no jurisdiction to address at all.",
      "C": "Suburban districts are private associations and therefore are not state actors subject to the clause.",
      "D": "A remedy may not reach districts that did not commit or contribute to the constitutional violation."
    },
    "answer": "D",
    "explanation": "The Detroit case held that interdistrict remedies require a showing that the other districts contributed to the violation. Busing was approved in the Charlotte case, so a blanket ban is incorrect. School desegregation is justiciable and federal courts have acted for decades. Public school districts are state actors, so the private association theory fails.",
    "id": 258
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "Challengers allege a district was drawn mainly by race, but the state says partisanship explains it and race merely correlates with party. What must challengers show?",
    "options": {
      "A": "That the district is bizarre in shape, since shape alone decides whether strict scrutiny applies.",
      "B": "That race predominated over traditional districting principles, disentangled from partisan goals.",
      "C": "That the plan had a disparate impact, because purpose is irrelevant in redistricting disputes.",
      "D": "That the legislature mentioned race at all, since awareness of race is itself a violation."
    },
    "answer": "B",
    "explanation": "The predominance test requires proof that race subordinated traditional principles, and recent precedent requires challengers to separate race from politics, with a presumption of legislative good faith. Shape is evidence but not decisive. Disparate impact alone does not establish a racial gerrymander. Legislators are often aware of race, and awareness alone does not violate the Constitution.",
    "id": 259
  },
  {
    "domain": "equal_protection",
    "chapter": 26,
    "question": "A state constitution disenfranchises people for certain crimes, and convention records show it aimed to exclude Black voters. It also excluded some poor whites. What result?",
    "options": {
      "A": "The provision is valid because it also burdened white voters and therefore is race neutral.",
      "B": "The provision is valid because a later generation of officials applied it without racial motive.",
      "C": "The provision is invalid because the discriminatory purpose was a motivating factor at adoption.",
      "D": "The provision is invalid if each current official enforcing it harbors personal racial animus."
    },
    "answer": "C",
    "explanation": "The Alabama disenfranchisement case held that a racially motivated provision is invalid even if supporters also had other targets. A neutral surface does not erase a discriminatory purpose that produced the effect. Later neutral application did not cure the taint on the facts decided. Demanding animus by each enforcing official ignores that the provision's own purpose controls.",
    "id": 260
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A city reserves 25 percent of its contract dollars for minority owned firms, citing broad historical discrimination in the construction trade nationwide. What result?",
    "options": {
      "A": "The plan is valid because cities may remedy any form of societal discrimination that harms residents.",
      "B": "The plan is valid if the city shows the reservation is rationally related to increasing opportunity.",
      "C": "The plan likely fails because the city lacks specific local evidence and narrow tailoring under strict scrutiny.",
      "D": "The plan is invalid because no government may consider race in contracting under any circumstances."
    },
    "answer": "C",
    "explanation": "Croson requires identified discrimination in the relevant market with a strong basis in evidence, and a flat percentage without neutral alternatives fails tailoring. Societal discrimination is not a compelling interest. Rational basis review does not apply to racial classifications. A flat prohibition overstates the law, since specific remedial programs can survive strict scrutiny.",
    "id": 261
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A federal agency gives bonus points to bidders from certain racial groups. The agency argues federal programs get a more lenient standard. Which is correct?",
    "options": {
      "A": "The same strict scrutiny applies to federal and state racial classifications alike.",
      "B": "Federal racial preferences receive intermediate scrutiny because Congress has enforcement powers.",
      "C": "Federal preferences receive rational basis review because immigration and commerce powers are broad.",
      "D": "Federal preferences are exempt from review because the Fourteenth Amendment binds the states."
    },
    "answer": "A",
    "explanation": "Adarand held that racial classifications by any level of government are subject to strict scrutiny, overruling the earlier intermediate standard for federal broadcasting preferences. The intermediate standard from that earlier case no longer governs. Broad federal powers do not reduce review of racial classifications. The federal government is bound through Fifth Amendment due process, so it is not exempt.",
    "id": 262
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A public university gives an automatic 20 point bonus to applicants of particular races on a 150 point index. What is the best analysis?",
    "options": {
      "A": "It is lawful because universities receive broad deference in deciding what builds a diverse student body.",
      "B": "It is lawful because a numerical bonus is a fair and objective way of treating applicants.",
      "C": "It is lawful if the bonus is smaller than the points awarded for academic performance and service.",
      "D": "It is unlawful because it classifies by race and lacks individualized, narrowly tailored consideration."
    },
    "answer": "D",
    "explanation": "The Michigan undergraduate point system failed even under the earlier diversity framework for making race decisive without individualized review, and after the 2023 decision race conscious selection based on such goals cannot be justified. Deference to academic judgment does not rescue a mechanical preference. A numerical bonus is the feature that made the program defective. The size of the bonus compared to other factors does not cure it.",
    "id": 263
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "After 2023, an applicant writes an essay describing how facing racial discrimination shaped her determination. May a university give weight to it?",
    "options": {
      "A": "No, because any mention of race in an application must be removed before the file is reviewed.",
      "B": "Yes, if the weight is tied to her individual qualities and not to her race as such.",
      "C": "Yes, and the university may also assign a set number of points to each minority applicant.",
      "D": "No, because the Court held that personal essays are a disguised form of racial quota."
    },
    "answer": "B",
    "explanation": "The majority expressly permitted consideration of an applicant's discussion of how race affected her life when the benefit is tied to character or unique ability. Redacting all mention of race goes beyond the holding. Points for each minority applicant would recreate the forbidden preference. The Court warned against using essays as a proxy but did not declare essays unlawful.",
    "id": 264
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A school district wants to reduce racial isolation and plans to assign each child to schools by race to reach a set balance. Which statement is best?",
    "options": {
      "A": "The plan is constitutional because any integration goal satisfies the intermediate scrutiny standard.",
      "B": "The plan is constitutional because elementary schools are exempt from strict scrutiny review.",
      "C": "The plan likely fails, though general tools such as attendance zone design may be permissible.",
      "D": "The plan is constitutional because districts may achieve balance whenever a majority of parents agree."
    },
    "answer": "C",
    "explanation": "Parents Involved struck down individualized racial assignments while Justice Kennedy's controlling concurrence left room for general measures that do not classify individual students. Integration goals do not move racial classifications to intermediate scrutiny. No exemption exists for young children. Parental approval cannot supply a compelling interest or narrow tailoring.",
    "id": 265
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A state constitution is amended by voters to prohibit racial preferences in public university admissions. A challenger claims this violates equal protection. What result?",
    "options": {
      "A": "The amendment is valid because states are not required to adopt race conscious policies.",
      "B": "The amendment is invalid because repealing a preference is itself a form of racial discrimination.",
      "C": "The amendment is invalid because voters may not decide questions about race through referendum.",
      "D": "The amendment is valid if the state first proves that past discrimination has been eliminated."
    },
    "answer": "A",
    "explanation": "Schuette upheld a Michigan amendment banning preferences, reasoning that the Constitution does not compel affirmative action. Repeal of an optional preference is not by itself a discriminatory classification. Voters may decide such policy questions, subject to other limits. No proof that discrimination has ended is required before a state ends an optional program.",
    "id": 266
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A city adopts a contracting preference after a study finds qualified minority firms receive far fewer awards than their availability would predict. Which fact would most strengthen the city's defense?",
    "options": {
      "A": "The council believes that minority role models would encourage young people to enter construction.",
      "B": "The city's population includes a larger share of minority residents than its business owners.",
      "C": "The city shows that several other municipalities in the region have adopted the very same preference already.",
      "D": "The city found specific discrimination, tried neutral measures and set a review date for the program."
    },
    "answer": "D",
    "explanation": "A strong basis in evidence of discrimination in the local market, consideration of race neutral alternatives and a limited duration are central to narrow tailoring. Role modeling was rejected as a compelling interest. Comparing contracts to general population is not the proper measure. That other cities have preferences does not show discrimination in this market.",
    "id": 267
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A prison temporarily houses all new arrivals by race to prevent gang violence. What standard governs a challenge?",
    "options": {
      "A": "A deferential standard, because prison administrators receive wide latitude on all matters of security and order.",
      "B": "Strict scrutiny, although safety may supply a compelling interest if the policy is narrowly tailored.",
      "C": "Rational basis, because incarcerated persons lose their right to equal protection while in custody.",
      "D": "No review, because temporary classifications that last a short time do not implicate the clause."
    },
    "answer": "B",
    "explanation": "Johnson v. California held that racial classifications in prisons receive strict scrutiny, while recognizing that security concerns may justify narrowly tailored measures. General prison deference does not govern racial classifications. Prisoners retain equal protection rights. A short duration may bear on tailoring but does not remove the classification from review.",
    "id": 268
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A federal program defines eligibility by membership in a federally recognized tribe rather than by ancestry. How would courts most likely treat the classification?",
    "options": {
      "A": "As a racial classification requiring strict scrutiny because tribal members share common ancestry.",
      "B": "As a sex classification requiring intermediate scrutiny because membership passes through parents.",
      "C": "As a political classification tied to tribal status, reviewed for a rational connection to federal obligations.",
      "D": "As a classification that automatically violates the Constitution because it treats citizens unequally."
    },
    "answer": "C",
    "explanation": "Morton v. Mancari treated preferences based on membership in federally recognized tribes as political rather than racial and subject to a deferential test, though state measures and ancestry based lines can raise different issues. Treating all tribal classifications as racial ignores that doctrine. Sex classification analysis is inapplicable. Unequal treatment alone is not automatically unconstitutional.",
    "id": 269
  },
  {
    "domain": "equal_protection",
    "chapter": 27,
    "question": "A university defends a race conscious admissions plan by citing the goal of training engaged citizens and leaders. What is the main defect after the 2023 decisions?",
    "options": {
      "A": "The goals are not sufficiently measurable for courts to assess whether race is being used properly.",
      "B": "The goals are too narrow because they concern higher education and not employment.",
      "C": "The goals are unlawful because universities may not pursue any goal related to leadership.",
      "D": "The goals fail because private universities alone may use race to serve educational purposes."
    },
    "answer": "A",
    "explanation": "The Court held that broad interests such as training leaders are not measurable enough for meaningful review and that the programs had no logical end point. The problem is not that the goals are too narrow. Universities may still pursue leadership through race neutral means. Private institutions receiving federal funds are bound by Title VI, so they receive no special permission.",
    "id": 270
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A state sells beer to women at 18 but to men at 21, citing higher male arrest rates for drunk driving. What standard and likely result?",
    "options": {
      "A": "Rational basis applies, and the law is valid because statistics support a difference between the sexes.",
      "B": "Intermediate scrutiny applies, and the weak link fails to justify sex as a proxy.",
      "C": "Strict scrutiny applies, and the law fails because sex classifications are suspect just like race.",
      "D": "Intermediate scrutiny applies, and the law is valid because public safety is an important objective."
    },
    "answer": "B",
    "explanation": "Craig v. Boren held that the objective must be important and the fit substantial, and a modest correlation between sex and the harm is not enough. Rational basis is not the test for sex classifications. A majority has not adopted strict scrutiny for sex. An important safety goal does not alone satisfy the fit requirement.",
    "id": 271
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A public military college admits only men and argues women would dislike its harsh method. Which response is correct?",
    "options": {
      "A": "The state wins because overall differences in preference are a sufficient basis for single sex admission.",
      "B": "The state wins if it opens any women's program somewhere in the state, however unequal its resources.",
      "C": "The state must show an exceedingly persuasive justification, and generalizations about women do not suffice.",
      "D": "The state loses because all single sex public education is unconstitutional under every circumstance."
    },
    "answer": "C",
    "explanation": "United States v. Virginia rejected reliance on overbroad generalizations and required a genuine and demanding justification, so those women with the capacity cannot be excluded. A separate program must offer comparable opportunities. A general preference of many women does not justify excluding those who would choose the program. The Court did not declare all single sex education unconstitutional.",
    "id": 272
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A state permits courts to order alimony from husbands but not from wives. What is the best analysis?",
    "options": {
      "A": "It likely fails because sex is used as a proxy for need when individual findings can determine need.",
      "B": "It survives because women as a group earn less than men, a sufficient compensatory rationale.",
      "C": "It survives because family law is reserved to the states and is not subject to equal protection.",
      "D": "It fails because alimony is a fundamental right that each spouse holds under the Constitution."
    },
    "answer": "A",
    "explanation": "Orr v. Orr struck down such a rule because individualized hearings could identify need without relying on sex, and compensatory rationales must address actual disadvantage. Group averages do not suffice when a sex neutral method exists. State family law remains subject to equal protection. Alimony is not a fundamental right.",
    "id": 273
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A state excludes all noncitizens, including permanent residents, from practicing law. What standard applies?",
    "options": {
      "A": "Rational basis, because lawyers perform a political function central to democratic self government.",
      "B": "Intermediate scrutiny, because noncitizens form a quasi suspect class much like children born outside of marriage.",
      "C": "Deference, because states share the federal government's plenary power over immigration matters.",
      "D": "Strict scrutiny, because state alienage classifications are suspect outside the political function exception."
    },
    "answer": "D",
    "explanation": "In re Griffiths applied strict scrutiny and held that a state may not bar noncitizens from the bar. Lawyers are not within the political function exception. Intermediate scrutiny is not the standard for alienage. States lack the federal government's immigration power, so they receive no similar deference.",
    "id": 274
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A state requires public school teachers to be citizens or to have applied for citizenship. A permanent resident who refuses to apply sues. What result?",
    "options": {
      "A": "The requirement fails strict scrutiny because teaching is an ordinary private occupation.",
      "B": "The requirement survives rational basis because teachers perform a government function in shaping citizens.",
      "C": "The requirement fails because Plyler forbids any distinction affecting public schools or education.",
      "D": "The requirement survives if the state proves noncitizen teachers cause measurably worse learning."
    },
    "answer": "B",
    "explanation": "Ambach v. Norwick held that teachers fall within the political function exception, so rational basis applies. Teaching in public schools is not an ordinary private occupation for this purpose. Plyler concerned the education of undocumented children, not teacher qualifications. No proof of worse learning is required under the deferential standard.",
    "id": 275
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A federal statute limits a benefit to noncitizens who have lived here 5 years and hold permanent status. What is the likely outcome of a challenge?",
    "options": {
      "A": "It fails because federal and state alienage classifications receive exactly the same strict scrutiny.",
      "B": "It fails because residence requirements are barred whenever a benefit concerns health care.",
      "C": "It survives because federal authority over immigration supports deferential review of such lines.",
      "D": "It survives if Congress shows that no noncitizen could be hurt by the limitation at all."
    },
    "answer": "C",
    "explanation": "Mathews v. Diaz upheld a similar federal rule, deferring to the political branches on immigration and naturalization. The state and federal standards differ for alienage. No rule bars residence requirements for health benefits in this setting. Rational review does not require that no one be harmed.",
    "id": 276
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A state law gives nonmarital children only 1 year after birth to prove paternity for support. Which analysis is best?",
    "options": {
      "A": "It likely fails intermediate scrutiny because the short period is not substantially related to proof concerns.",
      "B": "It survives rational basis review because statutes of limitations receive the greatest judicial deference.",
      "C": "It fails strict scrutiny because children born outside marriage form a suspect class like racial groups.",
      "D": "It survives because the parent may sue for support under general contract law at any later time."
    },
    "answer": "A",
    "explanation": "Clark v. Jeter applied intermediate scrutiny and rejected an unreasonably short limitations period. Deference for limitations periods does not apply when the line targets nonmarital children. The class is quasi suspect, not suspect. Contract law remedies are not a substitute and do not save the classification.",
    "id": 277
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A city imposes a mandatory retirement age of 55 for its firefighters. Which statement is correct?",
    "options": {
      "A": "The rule requires strict scrutiny because older workers have suffered a long history of prejudice.",
      "B": "The rule requires intermediate scrutiny because age closely resembles sex as an unchangeable trait.",
      "C": "The rule requires individualized testing for each firefighter before any person may be retired.",
      "D": "The rule needs only a rational relation to a legitimate interest such as fitness for duty."
    },
    "answer": "D",
    "explanation": "Age classifications receive rational basis review under Murgia and later cases, so a rough proxy for physical fitness is acceptable. Older people are not treated as a suspect class. Age is not quasi suspect like sex. Individualized testing is not constitutionally required, although statutes may impose other rules.",
    "id": 278
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A state bans a drug for minors when used to treat a particular diagnosis but allows it for other diagnoses, for both sexes. How did the Court treat such a law in 2025?",
    "options": {
      "A": "As a sex classification because any medical rule that mentions sex must receive intermediate scrutiny.",
      "B": "As a line based on age and medical use that receives rational basis review and survives.",
      "C": "As a fundamental rights case requiring strict scrutiny of the parents' decision to seek treatment.",
      "D": "As a suspect class case because transgender persons were held to be a quasi suspect group."
    },
    "answer": "B",
    "explanation": "Skrmetti held that Tennessee's law classified by age and medical use and was subject to rational basis review. The majority said mere reference to sex does not trigger heightened review. The case was decided on equal protection, not as a parental rights ruling. The Court did not hold that transgender status is quasi suspect.",
    "id": 279
  },
  {
    "domain": "equal_protection",
    "chapter": 28,
    "question": "A state limits girls' school sports teams to biological females. After the 2026 decisions, which statement is most accurate?",
    "options": {
      "A": "The law classifies by sex and survives intermediate scrutiny based on safety and fairness interests.",
      "B": "The law receives rational basis review because school sports rules are not subject to the Equal Protection Clause.",
      "C": "The law fails because schools must give an individualized exemption to each transgender athlete.",
      "D": "The law violates Title IX, although it satisfies the Equal Protection Clause under lenient review."
    },
    "answer": "A",
    "explanation": "The B.P.J. and Hecox decision applied intermediate scrutiny and held the laws substantially related to important interests, and it rejected a required individualized exemption. Sports rules by public schools are subject to equal protection. The Justices agreed that West Virginia's law did not violate Title IX, so the claim of a Title IX violation is wrong. The dissent did not require exemptions but would have sent the equal protection claim back for fact finding.",
    "id": 280
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A city bans picketing outside schools but exempts peaceful labor picketing. A civil rights group is cited. What result?",
    "options": {
      "A": "Valid, because labor picketing has a long tradition of special protection under the Constitution.",
      "B": "Invalid, because the law favors a subject matter and cannot survive strict scrutiny as drawn.",
      "C": "Valid, because the ban is a reasonable time and place rule that applies to all other speakers.",
      "D": "Invalid if the group proves that officials harbored personal hostility to its particular views."
    },
    "answer": "B",
    "explanation": "Mosley struck down a school picketing ban with a labor exemption because it preferred one subject. No constitutional rule gives labor picketing a special exemption from content neutrality. A time and place rule must be justified without reference to content, and this one is not. Proof of hostility is unnecessary when the law distinguishes by content on its face.",
    "id": 281
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A town permits large political signs but restricts signs directing people to a church event to small size and short duration. Which analysis is correct?",
    "options": {
      "A": "The rule is content neutral because the town had no intent to suppress the church's message.",
      "B": "The rule gets intermediate scrutiny because signs are a manner of communication and not speech.",
      "C": "The rule is valid because towns have broad power over aesthetics and traffic safety in their streets.",
      "D": "The rule is content based on its face, so it faces strict scrutiny despite any benign motive."
    },
    "answer": "D",
    "explanation": "Reed v. Town of Gilbert held that a facial distinction based on message triggers strict scrutiny regardless of motive. Lack of hostile intent does not make a facially content based law neutral. Signs are speech, so their regulation is not merely about manner when categories turn on message. Aesthetic and traffic interests did not justify the differential treatment.",
    "id": 282
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A city allows digital displays for signs advertising goods sold on site but not for signs advertising goods elsewhere. How should a court begin?",
    "options": {
      "A": "Treat the distinction as facially content neutral and then examine purpose and tailoring.",
      "B": "Apply strict scrutiny at once because an official must read the sign to apply the rule.",
      "C": "Strike down the law as viewpoint discrimination because it favors local merchants over distant ones.",
      "D": "Uphold the law without review because commercial signs receive no First Amendment protection."
    },
    "answer": "A",
    "explanation": "Reagan National Advertising held that an on and off premises line turns on location and does not trigger strict scrutiny merely because someone must read the sign, while purpose and fit remain open. Reading a sign does not automatically make a rule content based. A location line does not prefer a viewpoint. Commercial speech does receive constitutional protection.",
    "id": 283
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A protester burns a flag at a rally. A state law punishes desecration likely to offend observers. What result?",
    "options": {
      "A": "The conviction stands because burning is conduct that receives no constitutional protection at all.",
      "B": "The conviction stands under O'Brien because the law protects the flag as a physical object.",
      "C": "The conviction falls because the state's interest relates to suppressing the message conveyed.",
      "D": "The conviction falls if the protester can show that no observer was actually offended."
    },
    "answer": "C",
    "explanation": "Texas v. Johnson held that a law aimed at offensive treatment of the flag is tied to the message, so O'Brien's deferential test does not apply and the law fails strict scrutiny. Expressive conduct can be protected. O'Brien applies only when the interest is unrelated to suppression of expression. Actual offense among observers does not decide the constitutional question.",
    "id": 284
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A man burns a draft card in protest and is prosecuted under a law forbidding its destruction. What standard applies?",
    "options": {
      "A": "Strict scrutiny, because every act of protest is treated as pure speech under the First Amendment.",
      "B": "No scrutiny, because symbolic acts are not expression and fall outside the First Amendment.",
      "C": "The O'Brien test, because the law targets conduct with an interest unrelated to suppressing ideas.",
      "D": "The clear and present danger test, because the act occurred during a period of armed conflict."
    },
    "answer": "C",
    "explanation": "O'Brien upheld the conviction under a four part test for incidental burdens on expression when the government interest concerns administration of the draft. Protest does not turn every act into pure speech. Symbolic conduct can be expression, so the First Amendment is implicated. The clear and present danger formula is not the framework for this claim.",
    "id": 285
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A city requires concert performers in a park to use city sound equipment to control noise. The rule applies to all performers. What standard?",
    "options": {
      "A": "Strict scrutiny, because music is a fully protected form of expression under the First Amendment.",
      "B": "Content neutral time, place and manner review with significant interest and ample alternatives.",
      "C": "Least restrictive means review, so the city must show no gentler way to control noise exists.",
      "D": "Rational basis review, because a city owns the park and may set any rule it likes."
    },
    "answer": "B",
    "explanation": "Ward upheld such a rule under intermediate scrutiny, which requires narrow tailoring to a significant interest and ample alternative channels. Protection for music does not convert a neutral rule into a content based one. Narrow tailoring here does not require the least restrictive means. A park is a traditional public forum, so ownership does not license any rule.",
    "id": 286
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A state forbids licensed counselors from expressing one side of a contested view to minor clients in talk therapy. After 2026, what is the likely analysis?",
    "options": {
      "A": "No First Amendment review, since therapy is medical treatment rather than protected speech.",
      "B": "Rational basis review, since professional speech is a category that receives lesser protection.",
      "C": "Intermediate scrutiny as a content neutral regulation of the manner of delivering treatment.",
      "D": "A viewpoint based restriction on speech, requiring rigorous First Amendment scrutiny."
    },
    "answer": "D",
    "explanation": "Chiles v. Salazar held that a ban applied to talk therapy that dictates permitted views is viewpoint based and requires rigorous review. Labeling speech as treatment does not remove protection. NIFLA rejected a separate diminished category for professional speech. The law is not content neutral when it turns on which view is expressed.",
    "id": 287
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A federal law bars registration of trademarks using a living person's name without consent. A humorist wants to register a mocking slogan with a politician's name. What result?",
    "options": {
      "A": "The law survives because the Court upheld it as a content based but viewpoint neutral rule.",
      "B": "The law fails because every content based rule on trademarks must be struck down outright.",
      "C": "The law fails because it discriminates against viewpoints critical of public officials.",
      "D": "The law survives because trademarks are government speech that the First Amendment does not reach."
    },
    "answer": "A",
    "explanation": "Vidal v. Elster upheld the names clause, finding it content based but viewpoint neutral and consistent with history and tradition. Content based does not automatically mean invalid in this setting. The clause applies to praise and criticism alike, so it does not target a viewpoint. The Court did not treat trademarks as government speech in this way.",
    "id": 288
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A county fee for parade permits varies with the administrator's estimate of crowd hostility to the group. A challenger sues. What is the best result?",
    "options": {
      "A": "Valid, because counties may recover the actual costs of policing any demonstration they license.",
      "B": "Valid, because hostility of the audience is an objective fact that fees may properly reflect.",
      "C": "Invalid, because it lacks objective standards and lets officials charge for unpopular content.",
      "D": "Invalid, because no government may charge any fee for use of streets for expressive events."
    },
    "answer": "C",
    "explanation": "Forsyth County held that a discretionary fee based on anticipated hostility depends on the content of the speech and lacks narrow, objective standards. Cost recovery can be allowed, but not based on listeners' reactions. Audience hostility is tied to the message, so it cannot set the price. Fees are not forbidden altogether, so a flat ban on fees overstates the law.",
    "id": 289
  },
  {
    "domain": "first_amendment",
    "chapter": 29,
    "question": "A court is asked to enjoin a newspaper from printing classified documents, with the government showing speculative harm. What is the likely ruling?",
    "options": {
      "A": "Grant the order, because national security is a compelling interest that outweighs publication.",
      "B": "Deny the order, because a prior restraint carries a heavy presumption the government must overcome.",
      "C": "Grant the order pending a full trial, since injunctions are the least restrictive remedy available.",
      "D": "Deny the order because the press has an absolute immunity from any legal consequence."
    },
    "answer": "B",
    "explanation": "The Pentagon Papers case denied an injunction because the government had not carried its heavy burden to justify a prior restraint. A security label does not satisfy that burden by itself. Injunctions are not the least restrictive remedy, since they stop speech before it occurs. The press has no absolute immunity, and later prosecution is a separate question.",
    "id": 290
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A speaker at a rally tells listeners that someday, when the time is ripe, they should burn city hall; no one acts. May the state punish him?",
    "options": {
      "A": "Yes, because advocating arson creates a clear and present danger to public safety and property.",
      "B": "No, because the speech was not directed to producing imminent lawless action and likely to do so.",
      "C": "Yes, because a legislature may reasonably conclude that advocating violence is inherently dangerous.",
      "D": "No, because political speech at a rally receives absolute protection regardless of its likely effects."
    },
    "answer": "B",
    "explanation": "*Brandenburg* requires advocacy directed to imminent lawless action that is likely to occur, and a call to act at some indefinite time fails that test, as *Hess* shows. The clear and present danger formula in its early form no longer governs advocacy. Deference to a legislative finding of danger was the approach of *Gitlow*, which has been displaced. Political speech at rallies is not absolutely protected, since incitement and true threats can be punished there too.",
    "id": 291
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A state statute bans fighting words that insult a person because of political party membership, but no other fighting words. Is it valid?",
    "options": {
      "A": "Yes, because fighting words are unprotected, so the state may regulate any subset it wishes.",
      "B": "Yes, because protecting political participants is a compelling interest that justifies the narrower ban.",
      "C": "No, because fighting words became fully protected after the Court repeatedly declined to apply them.",
      "D": "No, because the law singles out a subset of the category according to the viewpoint or subject."
    },
    "answer": "D",
    "explanation": "*R.A.V.* holds that even within an unprotected category the government may not choose targets based on disfavored subjects or viewpoints, unless the line rests on the reason the category is unprotected, and party membership does not. The claim that any subset may be regulated is exactly what *R.A.V.* rejected. A protective purpose does not save a selective ban when a neutral ban on all fighting words would serve it equally. Fighting words remain a recognized category, though narrowly applied.",
    "id": 292
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A man repeatedly emails a neighbor saying she will regret crossing him; he claims he intended only to vent. What must the state prove about his mind?",
    "options": {
      "A": "That he consciously disregarded a substantial risk his messages would be viewed as threatening violence.",
      "B": "That he specifically intended to carry out violence against the neighbor at a particular time.",
      "C": "That a reasonable person receiving the messages would have understood them as threats of violence.",
      "D": "That his messages were likely to produce imminent lawless action by third parties who read them."
    },
    "answer": "A",
    "explanation": "*Counterman* requires at least recklessness about the threatening nature of the communication, which is a conscious disregard of a substantial risk. An intent to carry out violence is not required, since the harm of a threat is the fear it creates. A purely objective reasonable person test is constitutionally insufficient after *Counterman*, although context still matters to whether there is a threat. Imminent action by third parties is the incitement test and does not apply to threats.",
    "id": 293
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A newspaper prints a false statement about a mayor's use of city funds, relying on one source without checking. The mayor sues for libel. What must he prove?",
    "options": {
      "A": "That the newspaper was negligent in failing to verify the statement before publishing it to readers.",
      "B": "That the newspaper acted with hostility or ill will toward him when it decided to publish.",
      "C": "That the newspaper knew the statement was false or recklessly disregarded whether it was false.",
      "D": "That the statement was false, after which the newspaper must justify its own publication."
    },
    "answer": "C",
    "explanation": "A public official suing over official conduct must prove actual malice with convincing clarity under *Sullivan*. Negligence may suffice for private figures under *Gertz*, not for officials, and failure to investigate alone does not show serious doubts about truth. Ill will is common law malice and is not the constitutional standard. Proof of falsity is required but not sufficient, and the burden does not shift to the publisher to justify the story.",
    "id": 294
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A state makes it a crime to sell to adults or minors any video game depicting graphic violence, defining the games in detail. Which standard applies?",
    "options": {
      "A": "Rational basis review, because violent content for minors is a new category of unprotected expression.",
      "B": "Strict scrutiny, because the law restricts protected expression based on its content, outside any category.",
      "C": "The obscenity test, because graphic violence appeals to a morbid interest comparable to prurient interest.",
      "D": "Intermediate scrutiny, because video games are a commercial product sold for a profit to consumers."
    },
    "answer": "B",
    "explanation": "*Brown* held that violent video games are protected and that states may not invent a new category without a historical tradition, so a content-based ban receives strict scrutiny. Recognizing violence as unprotected was the step the Court refused to take. Obscenity is limited to sexual conduct and cannot be stretched to violence. Selling expression for profit does not make it commercial speech, which means speech proposing a transaction.",
    "id": 295
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A state bans all advertising of lawful retail prices for eyeglasses to discourage price competition. Which analysis applies to the ban?",
    "options": {
      "A": "Rational basis, because economic regulation of retailers receives deference from reviewing courts.",
      "B": "Strict scrutiny, because every content-based restriction on advertising by a business is presumptively invalid under the First Amendment.",
      "C": "The obscenity and indecency standards, because advertising is a lower-value form of expression.",
      "D": "The Central Hudson test, requiring a substantial interest, direct advancement and a reasonable fit."
    },
    "answer": "D",
    "explanation": "Truthful advertising of lawful activity is commercial speech reviewed under *Central Hudson*, and bans that keep consumers ignorant usually fail, as *Virginia Pharmacy* and *44 Liquormart* show. Rational basis applies to regulation of conduct, not to bans on truthful information. The Court has not applied full strict scrutiny to all commercial speech rules, though *Sorrell* asked for heightened review. Obscenity standards concern sexual material and have no application to price advertising.",
    "id": 296
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "Police arrest a man for wearing a shirt with a vulgar slogan about taxes into a county building; no one complains. Is the arrest valid?",
    "options": {
      "A": "No, because the undirected slogan is neither fighting words nor obscenity and offensiveness is not enough.",
      "B": "Yes, because profanity remains one of the categories of unprotected speech listed in older cases.",
      "C": "Yes, because visitors in government buildings are captive listeners who must be shielded from vulgarity.",
      "D": "No, because all speech in government buildings receives the same protection as speech in public parks."
    },
    "answer": "A",
    "explanation": "*Cohen* held that a vulgar message directed at no one cannot be punished merely because it offends, since it is not a personal insult and does not appeal to sexual interest. Profanity was listed in *Chaplinsky* but is no longer unprotected in itself. Visitors can avert their eyes, so the captive audience idea does not justify the arrest. Government buildings are often nonpublic forums, so speech there does not receive identical treatment to speech in parks, although this arrest still fails.",
    "id": 297
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A federal law punishes anyone who falsely claims to hold a college degree, whether or not anyone relies on the claim. How should a court analyze it?",
    "options": {
      "A": "Uphold it, because knowingly false statements of fact have no constitutional value and are unprotected.",
      "B": "Uphold it, because the government may police honesty about credentials under rational basis review.",
      "C": "Apply heightened scrutiny, because falsity alone does not place speech outside First Amendment protection.",
      "D": "Apply the actual malice rule, because the statute concerns false factual statements about identifiable persons."
    },
    "answer": "C",
    "explanation": "*Alvarez* rejected a categorical exception for lies, so a bare ban on false credential claims must survive heightened scrutiny and likely would fail for want of concrete harm. Treating knowing falsehoods as valueless and unprotected was the government's losing argument. Rational basis review does not apply to a content-based speech ban. Actual malice governs civil liability for defamation that injures another's reputation, which a boast about one's own degree does not do.",
    "id": 298
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A state bans possession at home of material depicting actual minors engaged in sexual conduct. A defendant relies on Stanley v. Georgia. What result?",
    "options": {
      "A": "He wins, because Stanley protects private possession of any sexually explicit material inside the home.",
      "B": "He loses, because Osborne allows the state to ban possession to destroy the market that harms children.",
      "C": "He wins, because the state must first prove that each image meets all three parts of Miller.",
      "D": "He loses, because private possession of any obscene material may be prosecuted after Paris Adult Theatre."
    },
    "answer": "B",
    "explanation": "*Ferber* and *Osborne* treat child pornography as its own category, and the compelling interest in protecting children supports a possession ban even at home. *Stanley* protects private possession of obscene material but does not reach child pornography. Child pornography need not satisfy *Miller*. *Paris Adult Theatre* concerned public theaters and did not overrule *Stanley* on home possession.",
    "id": 299
  },
  {
    "domain": "first_amendment",
    "chapter": 30,
    "question": "A statute criminalizes a wide range of protected and unprotected speech. A defendant whose own words were unprotected challenges it. May he prevail?",
    "options": {
      "A": "No, because litigants may assert just their own constitutional rights in federal court.",
      "B": "No, because overbreadth applies solely to commercial speech restrictions challenged by advertisers.",
      "C": "Yes, if any single hypothetical application of the statute would violate someone else's First Amendment rights.",
      "D": "Yes, if the unconstitutional applications are substantial relative to the statute's plainly legitimate sweep."
    },
    "answer": "D",
    "explanation": "Overbreadth lets a person invalidate a law on its face when its unlawful reach is substantial compared with its legitimate sweep, as in *Stevens*. The ordinary bar on raising others' rights is relaxed here to avoid chilling speech. Overbreadth does not apply to commercial speech in the usual way, so the second idea has it backwards. A single hypothetical invalid application is not enough, because the overbreadth must be substantial.",
    "id": 300
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A city bans all leafleting in its downtown public park to reduce litter. A resident challenges the ban. What is the likely result?",
    "options": {
      "A": "The ban fails because a total bar on leafleting burdens far more speech than littering justifies.",
      "B": "The ban is valid because it applies evenly to every message and is therefore content neutral.",
      "C": "The ban is valid because a city may manage its property as a private landowner would.",
      "D": "The ban fails just if the resident proves officials intended to suppress a particular viewpoint."
    },
    "answer": "A",
    "explanation": "In a traditional public forum, even a content-neutral rule must be narrowly tailored and leave ample alternatives, and banning leafleting to control litter burdens far more speech than necessary when the city can punish littering. Neutrality alone does not satisfy the test. The private landowner analogy was rejected in *Hague* and later cases. Proof of viewpoint motive is unnecessary because tailoring is an independent requirement.",
    "id": 301
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A public university funds student publications but denies money to a magazine because it analyzes politics from a religious perspective. Which statement is correct?",
    "options": {
      "A": "The denial is valid because funding decisions are government speech that is free from any viewpoint neutrality requirement.",
      "B": "The denial is required by the Establishment Clause because public money may not support religious views.",
      "C": "The denial is viewpoint discrimination in a limited forum, which the university generally may not engage in.",
      "D": "The denial is valid if it is reasonable, because limited forums permit any restriction on content."
    },
    "answer": "C",
    "explanation": "*Rosenberger* held that a funding program for diverse student voices is a limited forum where government may not discriminate by viewpoint, and a neutral program does not violate the Establishment Clause. Funding private student speech is not government speech, since the university disclaims authorship. The Establishment Clause did not require the exclusion. Limited forums require viewpoint neutrality as well as reasonableness, so reasonableness alone is insufficient.",
    "id": 302
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A city accepts a donated statue of a founder for a park but rejects another group's monument with a different message. What is the best analysis?",
    "options": {
      "A": "The rejection is viewpoint discrimination in a traditional public forum and requires strict scrutiny.",
      "B": "The permanent monuments are government speech, so the city may choose which messages to display.",
      "C": "The rejection is invalid because the city created a designated forum by accepting one private donation.",
      "D": "The rejection is valid if reasonable and viewpoint neutral under the nonpublic forum test."
    },
    "answer": "B",
    "explanation": "*Summum* held that permanent monuments on public land are government speech even when donated, so viewpoint neutrality does not apply, although other limits such as the Establishment Clause remain. A park is a forum for speakers, but a permanent monument is not ordinary private speech. Accepting one gift does not open the park to all monuments. Forum tests apply to private expression, not to the government's own message.",
    "id": 303
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A county clerk writes, as part of her assigned job, a memo alleging irregularities in an office audit and is then demoted. Does the First Amendment protect the memo?",
    "options": {
      "A": "Yes, because any public employee speech on government misconduct is protected from discipline.",
      "B": "Yes, because Pickering balancing favors employees whenever their speech concerns public money.",
      "C": "No, because public employees surrender all free speech rights when they accept government work.",
      "D": "No, because statements made pursuant to official duties are not speech made as a citizen."
    },
    "answer": "D",
    "explanation": "*Garcetti* holds that the First Amendment does not protect statements made pursuant to official duties, even on important public subjects, though statutes such as whistleblower laws may. Public concern alone does not protect job speech. *Pickering* balancing is reached only when the employee speaks as a citizen. Public employees keep substantial rights when speaking as citizens, so the claim that they surrender all rights is wrong.",
    "id": 304
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A student wears a shirt opposing a new school policy. No disruption occurs and none is reasonably forecast. The principal suspends her. What result?",
    "options": {
      "A": "She loses, because schools may restrict any expression that the administration considers inappropriate.",
      "B": "She loses, because Hazelwood gives schools control over all student expression on campus.",
      "C": "She prevails, because Tinker requires substantial disruption or invasion of others' rights to restrict it.",
      "D": "She prevails if she shows that the principal disagreed with her political viewpoint."
    },
    "answer": "C",
    "explanation": "*Tinker* protects personal student expression unless it would materially and substantially disrupt school work or invade others' rights. Administrative dislike is insufficient. *Hazelwood* concerns school-sponsored speech that bears the school's imprimatur, not a personal shirt. A showing of viewpoint motive would help but is not required, since the school must justify the restriction under the disruption standard.",
    "id": 305
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A state requires every private business to post the governor's personal slogan in its window. A shop owner refuses. Which case most directly supports her?",
    "options": {
      "A": "Wooley v. Maynard, because the state may not force a person to display an ideological message.",
      "B": "Zauderer, because required disclosures in commerce receive relaxed reasonable relationship review from courts.",
      "C": "Rumsfeld v. FAIR, because requiring access for others is treated as regulation of conduct.",
      "D": "Pleasant Grove v. Summum, because government speech may be placed on private property freely."
    },
    "answer": "A",
    "explanation": "Forcing a private person to display an ideological slogan is compelled speech under *Wooley* and *Barnette*. *Zauderer* covers factual, uncontroversial disclosures in advertising, not political slogans. *Rumsfeld* involved equal access for recruiters without requiring the schools to speak. *Summum* concerns government's own monuments on government land and gives no power to conscript private property.",
    "id": 306
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A transit agency sells commercial ads on buses but refuses all political ads. A candidate sues. How will a court most likely analyze the policy?",
    "options": {
      "A": "Strict scrutiny, because political speech receives the highest protection on any government property.",
      "B": "Reasonableness and viewpoint neutrality, because the advertising space is a nonpublic forum.",
      "C": "No review at all, because the agency may act exactly like a private advertising company.",
      "D": "Intermediate scrutiny, because selling advertising space is a form of commercial speech regulation."
    },
    "answer": "B",
    "explanation": "*Lehman* upheld refusal of political ads on city buses where the space was not opened for general expression, so a reasonable and viewpoint-neutral rule suffices. Political content alone does not convert bus space into a public forum. Government remains bound by the First Amendment even as proprietor, so no review is wrong. The commercial speech test governs regulation of private advertisers' speech, not the government's choice about its own space.",
    "id": 307
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A financial regulator privately warns insurers that they will face scrutiny unless they drop an advocacy group whose views she dislikes. What claim exists?",
    "options": {
      "A": "No claim, because government officials may freely express their opinions about any private group.",
      "B": "No claim, because the insurers are private companies whose business choices are not state action.",
      "C": "A claim if the regulator issued a formal written order requiring the insurers to end contracts.",
      "D": "A claim, because officials may not coerce third parties to punish a speaker for its advocacy."
    },
    "answer": "D",
    "explanation": "*Vullo* recognizes that threats to third parties aimed at suppressing disfavored advocacy violate the First Amendment, even though officials may criticize. Freedom to express an opinion does not include using regulatory power as a threat. The claim is against the official's conduct, so the private status of the insurers does not defeat it. A formal order is not required, because informal threats can coerce.",
    "id": 308
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A state law school admits all student groups on condition that they accept any student as a member. A religious club objects. What result under Martinez?",
    "options": {
      "A": "The policy is invalid because any burden on expressive association triggers strict scrutiny.",
      "B": "The policy is invalid because the school has created a traditional public forum for student clubs.",
      "C": "The policy is valid if reasonable and viewpoint neutral in the limited forum it created.",
      "D": "The policy is valid because student organizations have no First Amendment rights at all."
    },
    "answer": "C",
    "explanation": "*Martinez* upheld an all-comers policy as a reasonable, viewpoint-neutral condition on access to a limited forum. Expressive association claims in this subsidy setting were folded into forum analysis rather than strict scrutiny. A registered student organization program is not a traditional public forum such as a park. Student groups do have rights, which is why neutrality and reasonableness are still required.",
    "id": 309
  },
  {
    "domain": "first_amendment",
    "chapter": 31,
    "question": "A state requires large platforms to carry all political posts without moderation. Platforms bring a facial challenge. Which principle from Moody applies?",
    "options": {
      "A": "Curating others' speech is expressive, and courts must compare unlawful and lawful applications facially.",
      "B": "Platforms are common carriers, so the state may require carriage without any First Amendment review.",
      "C": "Platforms have no rights in feeds produced by algorithms because no human being writes them.",
      "D": "Facial challenges succeed whenever a single platform function is protected by the First Amendment."
    },
    "answer": "A",
    "explanation": "*Moody* treated curation as protected editorial activity and required a comparison of the laws' unconstitutional applications with their legitimate sweep. The Court did not accept a blanket common carrier rule that removes review. It left questions about some automated functions open rather than denying protection to all of them. One protected function does not by itself establish facial invalidity, which was why the cases were remanded.",
    "id": 310
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A state demands the membership list of an unpopular advocacy group, and members have faced threats. What standard governs the demand?",
    "options": {
      "A": "Rational basis, because states have broad power to investigate organizations operating within their borders.",
      "B": "Exacting scrutiny, requiring a substantial relation to an important interest and narrow tailoring.",
      "C": "Absolute protection, because membership lists may not be obtained by any branch of government.",
      "D": "Intermediate scrutiny for conduct, because maintaining a list is not a form of expressive activity."
    },
    "answer": "B",
    "explanation": "*NAACP v. Alabama* and *Bonta* protect associational privacy, and *Bonta* requires exacting scrutiny with narrow tailoring for compelled disclosure. Broad investigative power does not reduce review to rational basis. The protection is not absolute, since a sufficiently important and tailored demand can succeed. The list is not treated as ordinary conduct, because disclosure burdens the right to associate for expression.",
    "id": 311
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A federal court is asked to block a newspaper from printing leaked documents that officials say will embarrass the government. What is the likely result?",
    "options": {
      "A": "The injunction issues because the press clause does not protect publication of classified material.",
      "B": "The injunction issues if the government shows the newspaper acted negligently in obtaining them.",
      "C": "The injunction is denied unless the government meets the heavy burden that justifies a prior restraint.",
      "D": "The injunction is denied because the press enjoys greater constitutional rights than other citizens."
    },
    "answer": "C",
    "explanation": "The Pentagon Papers case requires the government to overcome a heavy presumption against prior restraints, and embarrassment does not do so. Classification alone does not automatically justify an injunction, although later prosecution raises separate issues. Negligence in obtaining documents is not the governing standard. The Court has generally declined to give the press greater rights than other speakers, so that rationale is mistaken.",
    "id": 312
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A grand jury subpoenas a reporter to identify a source who admitted a felony to her. No shield law applies. What result?",
    "options": {
      "A": "She must testify, because the First Amendment grants no privilege against relevant grand jury questions.",
      "B": "She may refuse, because the press clause protects the identity of confidential sources from disclosure.",
      "C": "She may refuse unless the government proves the information is unavailable from any other person.",
      "D": "She must testify if the source consents, since the confidentiality promise belongs to him."
    },
    "answer": "A",
    "explanation": "*Branzburg* held that reporters have no constitutional privilege to refuse relevant and good faith grand jury questions. A press clause right to shield sources was rejected. A requirement that information be unavailable elsewhere comes from some lower court and statutory tests, not from a constitutional rule in *Branzburg*. A source's consent creates no property right that controls a subpoena.",
    "id": 313
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A state caps what any individual may contribute to a candidate at an amount that allows effective campaigning. Which test applies?",
    "options": {
      "A": "Strict scrutiny, the same test that applies to limits on independent campaign expenditures.",
      "B": "Rational basis, because contribution limits regulate the movement of money rather than the content of speech.",
      "C": "Invalid per se, because money spent on elections is pure speech that no government may restrict.",
      "D": "Closely drawn scrutiny, upholding limits that fit a sufficiently important interest against corruption."
    },
    "answer": "D",
    "explanation": "*Buckley* reviews contribution limits under the closely drawn standard because they impose a lesser burden than expenditure limits. Full strict scrutiny is reserved for expenditure limits. Rational basis ignores the associational and expressive interest in contributing. A per se rule was not adopted, since the Court has upheld many contribution limits while striking ones so low that they cripple campaigns.",
    "id": 314
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A statute bars corporations from spending their own funds on advertisements supporting a candidate, made without any coordination. Is it valid?",
    "options": {
      "A": "Yes, because Austin permits government to counter the distorting effect of corporate wealth.",
      "B": "No, because independent expenditures do not give rise to quid pro quo corruption or its appearance.",
      "C": "Yes, because corporations are artificial entities created by state law that hold no rights under the First Amendment.",
      "D": "No, because Buckley requires the same treatment for contributions and independent expenditures."
    },
    "answer": "B",
    "explanation": "*Citizens United* held that independent expenditures by corporations may not be banned, because they pose no sufficient corruption risk. *Austin* and its antidistortion rationale were overruled. Corporate speech is protected, as *Bellotti* had already indicated. *Buckley* treated contributions and independent expenditures differently, so the last rationale reverses the doctrine.",
    "id": 315
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A civic club of 30,000 members with open enrollment refuses women, and a state law forbids the exclusion. What is the most likely outcome?",
    "options": {
      "A": "The club wins because any forced admission of members violates the freedom of association.",
      "B": "The club wins because large membership organizations receive the same constitutional protection given to intimate family association.",
      "C": "The state prevails because associational claims cannot arise against public accommodations statutes.",
      "D": "The state likely prevails, since compelling equality interests justify a slight burden on the club's message."
    },
    "answer": "D",
    "explanation": "*Roberts* upheld such an application because the club was large and nonselective, and equality served a compelling interest without significantly burdening its expression. Forced admission is not automatically unconstitutional. A large group with open enrollment is the opposite of an intimate association. *Dale* shows that associational claims can succeed against public accommodations laws, so the third rationale is wrong.",
    "id": 316
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A state closes a criminal trial at a prosecutor's request without any findings, and a newspaper objects. What result?",
    "options": {
      "A": "The closure is invalid because the public has an access right that only findings overcome.",
      "B": "The closure is valid because trial judges have unreviewable discretion over their own courtrooms.",
      "C": "The closure is valid because the press has no greater access right than the public.",
      "D": "The closure is invalid if the newspaper proves the judge meant to punish its coverage."
    },
    "answer": "A",
    "explanation": "*Richmond Newspapers* and later cases recognize a qualified right to attend criminal trials, which requires specific findings before closure. Judges do not have unreviewable discretion to close trials. The press having only the public's right does not help, because the public itself has the right of access. Proof of retaliatory motive is unnecessary when the findings required for closure are missing.",
    "id": 317
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A state imposes a special sales tax only on newspapers with circulation above a high threshold. Which statement is most accurate?",
    "options": {
      "A": "The tax is valid because states have wide latitude to design tax classifications of any business.",
      "B": "The tax is valid unless the publisher shows it was enacted to censor a particular editorial position.",
      "C": "The tax is presumptively unconstitutional because it singles out a segment of the press for burdens.",
      "D": "The tax is analyzed as an ordinary economic regulation under the deferential rational basis standard."
    },
    "answer": "C",
    "explanation": "*Grosjean* and *Minneapolis Star* show that taxes targeting the press or a small group of publishers require a compelling justification. General tax latitude does not extend to targeting the press. Proof of censorial motive is not required, as *Minneapolis Star* explained. Rational basis alone ignores the press clause concern that special burdens can be used as a weapon.",
    "id": 318
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A public financing law gives a participating candidate extra funds each time an opponent spends above a set amount. Is it constitutional?",
    "options": {
      "A": "Yes, because public subsidies add speech and impose no burden on the privately funded opponent.",
      "B": "No, because it penalizes the opponent's own spending without a sufficient anticorruption justification.",
      "C": "Yes, because equalizing candidates' financial resources is a compelling governmental interest.",
      "D": "No, because Buckley held that every form of public campaign financing violates the First Amendment rights of speakers."
    },
    "answer": "B",
    "explanation": "*Arizona Free Enterprise* struck a matching funds scheme because it forced private speakers to trigger money for their rivals. The claim that subsidies only add speech was rejected there. Equalization is not a permitted interest after *Buckley* and *Davis*. *Buckley* upheld presidential public financing, so public financing as such is not invalid.",
    "id": 319
  },
  {
    "domain": "first_amendment",
    "chapter": 32,
    "question": "A state requires a blanket primary in which nonmembers choose each party's nominee. A party sues. What is the best result?",
    "options": {
      "A": "The state prevails because elections are public functions that political parties have no right to control.",
      "B": "The state prevails if the law applies equally to every political party that appears on the ballot.",
      "C": "The party prevails if it proves that nonmembers actually changed the outcome of a nomination.",
      "D": "The party prevails because forced association with outsiders severely burdens its selection of nominees."
    },
    "answer": "D",
    "explanation": "*Jones* held that the blanket primary severely burdened party associational rights and failed strict scrutiny. Elections being public does not give the state control of a party's nominee choice. Equal application to all parties does not cure the intrusion. Proof of a changed outcome is not required, since the burden arises from the structure of the system.",
    "id": 320
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A public school opens each day with a short prayer composed by the district, with students allowed to leave. Is this constitutional?",
    "options": {
      "A": "Yes, because students who object may leave the room, which removes any element of coercion from the exercise.",
      "B": "No, because government may not compose official prayers for recitation, even with a voluntary option.",
      "C": "Yes, because the prayer is nonsectarian and the Town of Greece case approves such invocations.",
      "D": "No, if students prove that teachers punished those who chose not to participate."
    },
    "answer": "B",
    "explanation": "*Engel* struck a government-written school prayer despite a voluntary option. The opportunity to leave does not cure official sponsorship, and *Lee* recognizes subtle peer pressure in schools. *Town of Greece* concerned legislative prayer among adults and did not authorize school prayer. Proof of punishment is unnecessary because the violation lies in the official sponsorship itself.",
    "id": 321
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A state gives parents vouchers usable at any private school; most choose religious schools. A taxpayer argues the program establishes religion. What result?",
    "options": {
      "A": "The program is invalid because most of the public money ultimately flows to religious institutions and their missions.",
      "B": "The program is invalid because any public funds reaching religious schools violate the clause.",
      "C": "The program is valid if the religious schools agree to remove all religious instruction.",
      "D": "The program is valid because aid reaches religious schools through neutral rules and independent private choice."
    },
    "answer": "D",
    "explanation": "*Zelman* upheld a neutral voucher program relying on genuine private choice, and the share going to religious schools was not decisive. A rule that any public money reaching religious schools is forbidden has not been the law since *Everson* and later cases. Stripping religious instruction is not required, and *Carson* holds that a state may not exclude schools for religious use of benefits. The taxpayer would also face standing limits.",
    "id": 322
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A large cross honoring war dead has stood on public land for 90 years. A resident sues to remove it. Which approach applies?",
    "options": {
      "A": "A presumption of constitutionality applies to long-standing monuments whose meaning has become partly secular.",
      "B": "The Lemon test controls, requiring a secular purpose, secular effect and no excessive entanglement.",
      "C": "The cross is unconstitutional because a religious symbol on public land endorses a faith.",
      "D": "The suit fails because monuments accepted before Lemon was decided are exempt from review."
    },
    "answer": "A",
    "explanation": "*American Legion* presumes long-standing monuments constitutional, considering history, changed meaning and the hostility removal might convey. *Lemon* has been abandoned as the general test, as *Kennedy* stated. Religious symbols on public land are not automatically invalid. There is no rule exempting monuments accepted before Lemon from review, though standing must still be shown.",
    "id": 323
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A county creates an unemployment tax exemption only for religious charities that seek converts among those they serve. What standard applies?",
    "options": {
      "A": "Rational basis, because tax exemptions are matters of legislative grace in which lawmakers have very broad discretion.",
      "B": "The history and tradition test alone, without any consideration of preferences among faiths.",
      "C": "Strict scrutiny, because the rule prefers some religious groups over others based on theological choices.",
      "D": "Intermediate scrutiny, because the rule concerns economic activity by charitable organizations."
    },
    "answer": "C",
    "explanation": "*Catholic Charities Bureau* held that distinguishing religious groups by whether they proselytize is a denominational preference requiring strict scrutiny, following *Larson*. Legislative discretion over taxes does not permit preferences among faiths. A general history inquiry does not displace the rule against denominational preference. Intermediate scrutiny is not the standard for such discrimination.",
    "id": 324
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A rabbi is invited to deliver a short prayer at a public middle school graduation, and students are expected to stand. What result?",
    "options": {
      "A": "Constitutional, because legislative prayer history permits invocations at important civic events.",
      "B": "Unconstitutional, because school-arranged clergy prayer places subtle coercive pressure on students to participate.",
      "C": "Constitutional, because attendance at the graduation ceremony is technically voluntary for every student and family member.",
      "D": "Unconstitutional, because a member of the clergy may not appear at any public school event."
    },
    "answer": "B",
    "explanation": "*Lee v. Weisman* struck such a prayer because of psychological pressure in a school setting. The legislative prayer cases involve adults and a different history. Graduation being formally voluntary did not matter, since students could not realistically forgo it. Clergy may appear at school events for secular purposes; the problem is the official arrangement of prayer.",
    "id": 325
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A minister who teaches religion at a church school is fired and sues for age discrimination. Which doctrine most likely bars the suit?",
    "options": {
      "A": "The secular purpose requirement, because employment laws must not burden religious organizations.",
      "B": "The accommodation doctrine, which exempts religious organizations from all federal and state employment statutes governing their workers.",
      "C": "The neutral principles approach, which forbids courts from hearing any contract claim by clergy.",
      "D": "The ministerial exception, which lets a religious body choose who performs important religious functions."
    },
    "answer": "D",
    "explanation": "*Hosanna-Tabor* and *Our Lady* recognize a ministerial exception for employees performing important religious functions, including teaching the faith. The secular purpose idea is part of the older *Lemon* analysis and does not bar private suits. No accommodation doctrine exempts religious groups from all employment law. Neutral principles is a method for resolving some church property disputes, not a bar on clergy claims.",
    "id": 326
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A town board opens meetings with prayers from volunteer local clergy, mostly from one faith, without proselytizing. Residents object. What result?",
    "options": {
      "A": "The practice is valid because legislative prayer is grounded in history and no one is coerced.",
      "B": "The practice is invalid because prayers must be strictly nonsectarian to be offered at government meetings.",
      "C": "The practice is invalid because the town must ensure an equal number of prayers from each faith.",
      "D": "The practice is valid if every member of the board personally abstains from praying."
    },
    "answer": "A",
    "explanation": "*Town of Greece* upheld such prayer where the town did not discriminate among volunteers or coerce, and no denigration or proselytizing occurred. The Court rejected a nonsectarian requirement. Government need not achieve numerical balance among faiths. Board members' personal participation does not determine validity.",
    "id": 327
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A state law requires teaching a religiously based account of origins whenever evolution is taught. Which case most directly condemns it?",
    "options": {
      "A": "Zorach v. Clauson, because schools may not release students for religious instruction.",
      "B": "Van Orden v. Perry, because religious content in public buildings is presumptively forbidden.",
      "C": "Edwards v. Aguillard, because the law's primary purpose is to advance a religious belief.",
      "D": "Town of Greece v. Galloway, because government may not sponsor religious content in schools."
    },
    "answer": "C",
    "explanation": "*Edwards* struck a Louisiana balanced treatment law because its purpose was to promote a religious doctrine. *Zorach* upheld off-campus released time. *Van Orden* upheld a long-standing monument and does not presume religious content forbidden. *Town of Greece* concerned prayer at town meetings and said nothing condemning curriculum rules.",
    "id": 328
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A public high school teacher silently bows her head to pray during her lunch break, and the district disciplines her. What is the best analysis?",
    "options": {
      "A": "The district must discipline her, because any prayer by a public employee establishes a religion.",
      "B": "The district likely violates her free exercise and speech rights, since her private prayer coerces no one.",
      "C": "The district may discipline her because her speech occurs pursuant to her official teaching duties.",
      "D": "The district may discipline her if it believes observers might perceive government endorsement."
    },
    "answer": "B",
    "explanation": "*Kennedy* protects a public employee's private religious expression and rejected an Establishment Clause defense based on perceived endorsement. Not every prayer by an employee is government action. Silent personal prayer is not a task the district pays her to perform. Endorsement perception alone is no longer the test.",
    "id": 329
  },
  {
    "domain": "first_amendment",
    "chapter": 33,
    "question": "A state law gives employees an absolute right to refuse work on their Sabbath, whatever the cost to employers. What result under Caldor?",
    "options": {
      "A": "Valid, because the First Amendment permits government to accommodate religious observance in the workplace.",
      "B": "Valid, because the Free Exercise Clause requires private employers to grant Sabbath leave.",
      "C": "Invalid, because the law regulates private employers who have no connection to government action.",
      "D": "Invalid, because the unyielding preference for Sabbath observers advances religion at the expense of others."
    },
    "answer": "D",
    "explanation": "*Caldor* struck an absolute Sabbath preference that ignored the interests of employers and other workers. Accommodation is often permitted but not without limits. The Free Exercise Clause restricts government and does not require private employers to act. The state law itself is government action, so the lack of government involvement in the workplace is no defense.",
    "id": 330
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "A state bans all consumption of a certain plant; a worshipper uses it in a ceremony. No exemptions exist. Which standard governs her free exercise claim?",
    "options": {
      "A": "Strict scrutiny, because every substantial burden on a sincere religious practice triggers that test.",
      "B": "Absolute protection, because religious conduct receives the same immunity as religious belief.",
      "C": "Intermediate scrutiny, because the law regulates conduct with an incidental effect on religion.",
      "D": "Smith review, under which a neutral, generally applicable law needs no compelling justification."
    },
    "answer": "D",
    "explanation": "*Smith* holds that neutral and generally applicable laws are valid even when they burden religious conduct, and the law here has no exemptions. Strict scrutiny for any substantial burden was the older *Sherbert* approach, now limited. Only belief is absolutely protected. An intermediate standard from free speech doctrine does not govern free exercise claims under *Smith*.",
    "id": 331
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "A city bans animal slaughter in ritual settings but allows it for food, pest control and hunting. A church that sacrifices animals sues. What result?",
    "options": {
      "A": "The ban is valid because it applies to every person who performs a ritual slaughter.",
      "B": "The ban likely fails strict scrutiny because it is neither neutral nor generally applicable.",
      "C": "The ban is valid because public health is an important interest that supports any rule.",
      "D": "The ban fails if the church shows that city officials admitted their hostility in writing."
    },
    "answer": "B",
    "explanation": "*Lukumi* struck similar ordinances that targeted religious sacrifice while permitting comparable secular killing, triggering strict scrutiny that the city could not meet. Formal application to all who perform rituals does not make a law neutral when its object is religious. An important health interest is insufficient under strict scrutiny, especially when the law is underinclusive. Hostility can be shown from text, operation and history, without written admissions.",
    "id": 332
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "A foster care contract lets a commissioner grant exemptions from a nondiscrimination rule at her sole discretion, though she never has. A religious agency objects. Which is correct?",
    "options": {
      "A": "The rule is generally applicable because no exemption has actually ever been granted to anyone.",
      "B": "The agency loses because government contracting and grant programs are categorically exempt from the Free Exercise Clause.",
      "C": "The system of discretionary exemptions defeats general applicability, so strict scrutiny applies.",
      "D": "The agency wins if it proves the commissioner personally dislikes its religious tradition."
    },
    "answer": "C",
    "explanation": "*Fulton* held that a mechanism for individualized exemptions removes a rule from *Smith*, even if unused. The absence of past exemptions does not matter. Government remains bound by the clause when it contracts, although it has some latitude as manager. Proof of personal dislike is not required once general applicability fails.",
    "id": 333
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "A state tuition program for private schools excludes any school that teaches religion. A religious school sues. What is the most likely outcome?",
    "options": {
      "A": "The exclusion violates the Free Exercise Clause because it disqualifies schools for their religious character.",
      "B": "The exclusion is valid under Locke because states may refuse to fund any education that includes religious teaching.",
      "C": "The exclusion is required by the Establishment Clause even though parents choose the school.",
      "D": "The exclusion is valid because a neutral eligibility rule about curriculum needs just rational basis."
    },
    "answer": "A",
    "explanation": "*Carson* held that a state funding private schools may not exclude religious schools, whether the ground is status or use. *Locke* concerned funding the training of clergy and has been confined. Aid through private choice does not violate the Establishment Clause under *Zelman*. A rule singling out religion is not neutral, so rational basis does not apply.",
    "id": 334
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "During an emergency a state limits worship gatherings to 10 people but lets comparable retail spaces admit many more. Which analysis applies?",
    "options": {
      "A": "Rational basis, because emergency health measures receive deference from reviewing courts.",
      "B": "Smith review, because the limit applies to all congregations of every religious tradition.",
      "C": "Strict scrutiny, because comparable secular activity posing similar risk is treated more favorably.",
      "D": "Rational basis, because retail shopping and religious worship serve plainly different human purposes during an emergency."
    },
    "answer": "C",
    "explanation": "*Tandon* holds that favoring comparable secular activity defeats general applicability, with comparability judged by the risk to the government's interest. Emergencies do not suspend the rule, as *Roman Catholic Diocese* showed. Equal treatment among religions does not cure unequal treatment compared with secular activity. The purposes people have for gathering are not the measure of comparability.",
    "id": 335
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "A federal prison rule bars a sincere inmate's religious headwear; officials cite security but offer no evidence that alternatives would fail. Which statute and result?",
    "options": {
      "A": "RFRA applies, but federal courts may not review security interests asserted by prison officials.",
      "B": "Federal law applies the least restrictive means test, and the unsupported rule is likely to fail.",
      "C": "Smith applies, so the neutral prison rule is valid without any further justification.",
      "D": "The claim fails because prisoners lose all free exercise protection upon their lawful conviction."
    },
    "answer": "B",
    "explanation": "Federal prison rules are governed by the Religious Freedom Restoration Act, and *Holt*, applying the parallel 2000 statute to a state prison, shows that officials must prove no less restrictive means would work. Prison security receives some respect but not immunity from review. The statute supersedes *Smith* for federal actors. Prisoners retain protection both under the statutes and, in reduced form, under the Constitution.",
    "id": 336
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "A claimant says her faith forbids working on a holy day. Her church's official teaching allows it. How should a court treat this?",
    "options": {
      "A": "Reject the claim, because the court must accept the denomination's official interpretation.",
      "B": "Reject the claim unless she shows the belief is central to her religious tradition.",
      "C": "Decide whether her interpretation of scripture is theologically correct before ruling.",
      "D": "Ask whether her belief is sincere and religious, not whether other members share it."
    },
    "answer": "D",
    "explanation": "*Thomas* and *Frazee* protect an individual's sincere religious belief even if others in the faith disagree. Official church teaching is not controlling. Courts do not measure the centrality of a belief. Deciding theological correctness is exactly what *Ballard* and related cases forbid.",
    "id": 337
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "A state enacts a neutral law that burdens a church; the church relies on the federal Religious Freedom Restoration Act. What is the best response?",
    "options": {
      "A": "The federal Act does not bind states, since City of Boerne held Congress lacked that enforcement power.",
      "B": "The federal Act applies to all levels of government and requires the state to satisfy strict scrutiny.",
      "C": "The federal Act was struck down in full and no longer applies to any government actor.",
      "D": "The federal Act applies to states when the burden falls on a church rather than a person."
    },
    "answer": "A",
    "explanation": "*City of Boerne* held the Act unconstitutional as applied to the states, so the church needs *Smith*'s exceptions, a state statute or another federal law. It does not bind all levels of government. The Act still governs the federal government, as *O Centro* and *Hobby Lobby* show. The identity of the claimant as a church does not change the holding.",
    "id": 338
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "An elementary school reads storybooks on gender and marriage and refuses opt outs to parents whose faith objects. What does Mahmoud support?",
    "options": {
      "A": "The parents lose because the policy is neutral and applies to every student equally.",
      "B": "The parents lose because Smith bars any claim against public school curriculum.",
      "C": "The parents have a likely claim triggering strict scrutiny because of the burden on religious upbringing.",
      "D": "The parents have an automatic right to remove objectionable material from every student's classroom."
    },
    "answer": "C",
    "explanation": "*Mahmoud* held that instruction posing a real threat to parents' religious upbringing of young children triggers strict scrutiny even if neutral, supporting opt outs. Neutrality therefore does not end the inquiry. *Smith* does not bar this claim, since the Court relied on *Yoder*. The decision concerned opting one's own children out, not removing books for everyone.",
    "id": 339
  },
  {
    "domain": "first_amendment",
    "chapter": 34,
    "question": "A state prisoner sues a corrections officer individually for money damages under the 2000 religious land use and prisoners Act. What result?",
    "options": {
      "A": "The suit proceeds because Tanzin permits money damages against officials under every federal religious liberty statute.",
      "B": "The claim is unavailable, since the Act does not permit individual-capacity damages against state officers.",
      "C": "The suit proceeds because prisoners have no other remedy against a state prison system.",
      "D": "The claim is unavailable because prisoners cannot invoke the Act against any official at all."
    },
    "answer": "B",
    "explanation": "*Landor* held that the 2000 Act does not allow individual-capacity damages against state prison officials, because they did not agree to such liability as a condition of federal funds. *Tanzin* concerned RFRA claims against federal officials. Prisoners may still seek other relief, so the lack of a remedy claim is incorrect. The Act does protect prisoners, so a total bar is wrong.",
    "id": 340
  }
];
