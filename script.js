"use strict";

/* =========================================================
   VICTOR AKOYO PORTFOLIO
   Main interaction script

   Important resilience rule:
   Content is visible by default in CSS.
   JavaScript only adds reveal animation classes after it
   has successfully started.
========================================================= */


/* =========================================================
   MOTION PREFERENCE
========================================================= */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================================================
   CURRENT YEAR
========================================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================================
   MOBILE MENU
========================================================= */

const mobileMenuButton = document.getElementById("mobileMenuButton");
const mainNav = document.getElementById("mainNav");


function closeMobileMenu({ returnFocus = false } = {}) {

    if (!mainNav) {
        return;
    }

    mainNav.classList.remove("open");
    document.body.classList.remove("nav-open");

    if (mobileMenuButton) {

        mobileMenuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        if (returnFocus) {

            mobileMenuButton.focus({
                preventScroll: true
            });

        }

    }

}


if (
    mobileMenuButton &&
    mainNav
) {

    mobileMenuButton.addEventListener(
        "click",
        () => {

            const isOpen =
                mainNav.classList.toggle("open");

            document.body.classList.toggle(
                "nav-open",
                isOpen
            );

            mobileMenuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        }
    );


    mainNav
        .querySelectorAll("a")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {
                    closeMobileMenu();
                }
            );

        });


    /*
       Close mobile navigation when the user taps/clicks
       anywhere outside the menu.
    */

    document.addEventListener(
        "click",
        event => {

            if (
                !mainNav.classList.contains("open")
            ) {
                return;
            }


            const target =
                event.target;


            if (
                mainNav.contains(target) ||
                mobileMenuButton.contains(target)
            ) {
                return;
            }


            closeMobileMenu();

        }
    );

}


/* =========================================================
   REVEAL ON SCROLL
   Fail-safe: elements stay visible if JS ever fails.
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


function revealEverything() {

    revealElements.forEach(
        element => {

            element.classList.remove(
                "reveal-pending"
            );

            element.classList.add(
                "visible"
            );

        }
    );

}


if (
    reducedMotion ||
    !("IntersectionObserver" in window)
) {

    revealEverything();

} else {

    /*
       Only now, after JavaScript is confirmed to be running,
       do we make reveal elements temporarily hidden.
    */

    function revealElement(element) {

        element.classList.add("visible");

    }


    function revealNearViewport() {

        revealElements.forEach(
            element => {

                if (
                    element.classList.contains("visible")
                ) {
                    return;
                }

                const rect =
                    element.getBoundingClientRect();

                if (
                    rect.top < window.innerHeight + 96 &&
                    rect.bottom > -48
                ) {
                    revealElement(element);
                }

            }
        );

    }


    revealElements.forEach(
        element => {

            const rect =
                element.getBoundingClientRect();

            if (
                rect.top < window.innerHeight &&
                rect.bottom > 0
            ) {
                element.classList.add("visible");
                return;
            }

            element.classList.add(
                "reveal-pending"
            );

        }
    );


    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(
                    entry => {

                        if (
                            !entry.isIntersecting
                        ) {
                            return;
                        }


                        revealElement(
                            entry.target
                        );


                        revealObserver.unobserve(
                            entry.target
                        );

                    }
                );

            },

            {
                threshold: 0.01,
                rootMargin:
                    "96px 0px 96px 0px"
            }

        );


    revealElements.forEach(
        element => {

            if (
                !element.classList.contains("visible")
            ) {
                revealObserver.observe(
                    element
                );
            }

        }
    );


    let revealTick = 0;

    function scheduleRevealCheck() {

        if (revealTick) {
            return;
        }

        revealTick = window.requestAnimationFrame(
            () => {
                revealTick = 0;
                revealNearViewport();
            }
        );

    }


    window.addEventListener(
        "scroll",
        scheduleRevealCheck,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        scheduleRevealCheck
    );


    /*
       Fail-safe:
       anything near the viewport becomes visible even if
       IntersectionObserver behaves unexpectedly.
    */

    window.setTimeout(
        revealNearViewport,
        400
    );

    window.setTimeout(
        () => {
            revealElements.forEach(
                revealElement
            );
        },
        2500
    );

}


/* =========================================================
   COUNTERS
========================================================= */

const counters =
    document.querySelectorAll(
        ".counter"
    );


const COUNTER_DURATION =
    800;


function easeOutCubic(
    progress
) {

    return (
        1 -
        Math.pow(
            1 - progress,
            3
        )
    );

}


function animateCounter(
    counter
) {

    if (
        !counter ||
        counter.dataset.animated ===
            "true"
    ) {
        return;
    }


    counter.dataset.animated =
        "true";


    const start =
        Number(
            counter.dataset.start ||
            0
        );


    const target =
        Number(
            counter.dataset.target ||
            0
        );


    if (reducedMotion) {

        counter.textContent =
            target;

        return;

    }


    const startTime =
        performance.now();


    function update(
        currentTime
    ) {

        const elapsed =
            currentTime -
            startTime;


        const progress =
            Math.min(
                elapsed /
                COUNTER_DURATION,
                1
            );


        const eased =
            easeOutCubic(
                progress
            );


        const value =
            Math.round(
                start +
                (
                    target -
                    start
                ) *
                eased
            );


        counter.textContent =
            value;


        if (
            progress < 1
        ) {

            requestAnimationFrame(
                update
            );

        } else {

            counter.textContent =
                target;

        }

    }


    requestAnimationFrame(
        update
    );

}


if (counters.length) {

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        counters.forEach(
            animateCounter
        );

    } else {

        const counterObserver =
            new IntersectionObserver(

                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                !entry.isIntersecting
                            ) {
                                return;
                            }


                            animateCounter(
                                entry.target
                            );


                            counterObserver.unobserve(
                                entry.target
                            );

                        }
                    );

                },

                {
                    threshold: 0.35
                }

            );


        counters.forEach(
            counter => {

                counterObserver.observe(
                    counter
                );

            }
        );

        window.setTimeout(
            () => {
                counters.forEach(
                    animateCounter
                );
            },
            2200
        );

    }

}

function settleCounter(counter) {

    if (!counter) {
        return;
    }

    const target =
        counter.dataset.target;

    if (target) {
        counter.textContent = target;
    }

}

window.setTimeout(
    () => {
        counters.forEach(
            settleCounter
        );
    },
    2800
);


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const navigationLinks =
    document.querySelectorAll(
        ".main-nav a"
    );


const navigationSections =
    Array.from(
        navigationLinks
    )
        .map(
            link => {

                const selector =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !selector ||
                    !selector.startsWith("#")
                ) {

                    return null;

                }


                try {

                    return document.querySelector(
                        selector
                    );

                } catch {

                    return null;

                }

            }
        )
        .filter(Boolean);


function updateActiveNavigation() {

    const position =
        window.scrollY +
        150;


    let activeSection =
        "";


    navigationSections.forEach(
        section => {

            const top =
                section.offsetTop;


            const bottom =
                top +
                section.offsetHeight;


            if (
                position >= top &&
                position < bottom
            ) {

                activeSection =
                    section.id;

            }

        }
    );


    navigationLinks.forEach(
        link => {

            link.classList.remove(
                "active"
            );


            if (
                link.getAttribute(
                    "href"
                ) ===
                `#${activeSection}`
            ) {

                link.classList.add(
                    "active"
                );

            }

        }
    );

}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    {
        passive: true
    }
);


window.addEventListener(
    "load",
    updateActiveNavigation
);


/* =========================================================
   CASE STUDY DATA
========================================================= */

const caseStudyData = {


    logistics: {

        kicker:
            "Supply Chain Transformation • Rattan Direct",

        title:
            "Restructuring warehousing and final-mile operations",

        summary:
            "A commercial and operational transformation across warehousing, 3PL and final-mile delivery that materially changed the logistics cost base.",

        problem:
            "Warehousing, storage, unloading, picking and delivery structures were creating significant cost and operational friction. The business needed a more efficient logistics model without losing service continuity.",

        analysis:
            "Historical rate cards, invoice structures, storage models, unloading charges, picking methods and final-mile costs were compared across providers. The review focused on the commercial drivers underneath the headline rates rather than treating logistics as one blended cost.",

        action:
            "Benchmarked providers, negotiated commercial terms and SLAs, redesigned parts of the picking-cost model, challenged invoice structures and led the operational transition from Denholm into a more efficient ArrowXL/RXL model while managing inbound continuity. Operated against confirmed 3PL and service targets of 95% OTIF, 90% picking accuracy, under 0.2% warehouse damage, 48-hour ad hoc turnaround and 12-hour customer service response.",

        tools:
            "Rate-card and invoice analysis, 3PL commercial negotiation, SLA review against OTIF, picking accuracy, damage and response targets, warehouse capacity planning, transition governance, executive reporting and operational issue management.",

        result:
            "~GBP 520K annual logistics savings",

        resultDetail:
            "Approximately GBP 400K in warehouse/3PL savings plus approximately GBP 120K in final-mile savings. The 95% OTIF, 90% picking accuracy, under 0.2% warehouse damage, 48-hour ad hoc and 12-hour CX figures are operating targets, not recorded achieved results.",

        learning:
            "Demonstrates commercial judgement, provider management, negotiation, operating-model redesign and the ability to turn detailed cost analysis into a material business outcome."

    },


    china: {

        kicker:
            "International Supplier & Manufacturing Development • China • March 2025",

        title:
            "Supplier continuity and early-stage manufacturing formalisation",

        summary:
            "A two-week China trip combining supplier engagement, business-continuity negotiation, manufacturing learning and practical quality/process formalisation at an early-stage Hunan furniture operation.",

        problem:
            "Rattan Direct was navigating a difficult cash-flow period while relying on key Chinese suppliers for 2025 production. At the same time, a new Hunan operation intended initially to supply Rattan Direct was producing but still operating with relatively informal work instructions and process controls.",

        analysis:
            "The first week was used to observe established supplier practices across factory layout, workstations, manufacturing processes, work instructions, quality checks, health and safety, packaging and logistics. Customer-return evidence and known product issues were also used to compare expected quality with what was being produced.",

        action:
            "Supported the MD and sourcing consultant during a face-to-face continuity negotiation with Vivid, explaining the logistics savings and expected cash-flow improvement. At the Hunan operation, created QC sheets, workstation layouts, process-flow documentation, safety rules, inspection checklists, illustrated defect standards, packing standards, 5S/housekeeping guidance and worker instructions. Also advised on weaving retention, critical weld integrity, complete powder-coat coverage and handling of freshly coated frames to prevent finish marks.",

        tools:
            "Supplier review, approved samples, customer photographs and complaint evidence, product knowledge, visual inspection, QC documentation, work instructions, 5S, process mapping, packaging standards and factory-floor observation.",

        result:
            "Supplier production restarted and process controls were strengthened",

        resultDetail:
            "Supplier agreed to resume 2025 production after the negotiation, with aluminium frames already being worked on before the visit ended. The Hunan team adopted the quality and process recommendations.",

        learning:
            "Demonstrates direct international supplier exposure, business-continuity support, manufacturing-process understanding, quality-at-source thinking and practical early-stage factory-process formalisation.",


        gallery: [

            {
                src:
                    "images/china/china-vivid-supplier-visit.webp",

                alt:
                    "Victor Akoyo outside the Vivid supplier factory in China"
            },


            {
                src:
                    "images/china/china-product-quality-review.webp",

                alt:
                    "Victor reviewing a woven outdoor furniture product during a China supplier visit"
            },


            {
                src:
                    "images/china/china-aluminium-frame-production.webp",

                alt:
                    "Aluminium outdoor furniture frames during production at a supplier factory"
            },


            {
                src:
                    "images/china/china-frame-welding-process.webp",

                alt:
                    "Welding equipment and aluminium furniture frames during production"
            },


            {
                src:
                    "images/china/china-weaving-quality-detail.webp",

                alt:
                    "Close-up of woven furniture showing weaving process and quality detail"
            },


            {
                src:
                    "images/china/china-finished-outdoor-furniture.webp",

                alt:
                    "Finished woven outdoor furniture at a China supplier"
            }

        ]

    },


    eos: {

        kicker:
            "Business Operations • Optimise Outsourcing",

        title:
            "Embedding an operating system for execution",

        summary:
            "Internal EOS Integrator ownership across planning, meeting cadence, Rocks, scorecards, accountability and issue follow-through.",

        problem:
            "A growing business needed a repeatable mechanism for turning leadership priorities into visible commitments, weekly follow-through and cross-functional accountability.",

        analysis:
            "The requirement was broader than running meetings. Vision, quarterly priorities, scorecards, Issues/IDS, current and future accountabilities and department-level execution needed to connect to one operating rhythm.",

        action:
            "Functioned as the internal Integrator: owned the quarterly VTO review cadence, ran SLT Level 10 meetings, managed company and departmental Rocks in Sage HR using RAG status, created and maintained current/future Accountability Charts, owned the Issues List and Microsoft Teams Planner follow-up, operated daily huddles and other tactical meeting rhythms, ran the weekly Win the Week execution practice, and owned the leadership KPI scorecard process recorded as 18 named KPIs.",

        tools:
            "EOS/VTO, Level 10s, IDS, quarterly Rocks, Sage HR RAG tracking, current/future Accountability Charts, Microsoft Teams Planner, KPI scorecards, daily huddles, cash-flow tactical reviews and quarterly organisational check-ups.",

        result:
            "A structured cross-functional execution rhythm",

        resultDetail:
            "Leadership priorities were connected to weekly measures, quarterly Rocks, issue-solving, ownership and recurring review rather than left as isolated plans.",

        learning:
            "Demonstrates operating-system thinking: connecting vision, measures, meetings, accountability and decision-making. Strategic content was collaboratively authored; the operating cadence and Integrator mechanism were the core area of ownership."

    },


    quality: {

        kicker:
            "Quality + Product Improvement • Rattan Direct",

        title:
            "Reducing returns through product and process improvement",

        summary:
            "A cross-functional quality improvement effort spanning supplier quality, packaging, handling, delivery, reverse logistics and product-design changes. The later Rattan Direct role also covered a 10-person customer service team and annual new product launches through stock arrival and go-live.",

        problem:
            "Returns were being driven by several failure modes across the product journey, including defects, packaging weaknesses, handling damage and delivery-related issues.",

        analysis:
            "Return data, recurring defect patterns, customer photographs, warehouse observations, delivery issues and supplier-quality findings were used to distinguish where failures were occurring and where controls or product changes were needed.",

        action:
            "Coordinated supplier-quality actions, packaging improvements, delivery-quality reviews and reverse-logistics interventions. Product-design changes included moving some feet from plastic to aluminium where transit damage was recurring. China supplier visits also allowed customer evidence to be taken back into manufacturing discussions. Separately from five supply-chain direct reports, managed the 10-person customer service team, including KPIs and approvals for refunds, cancellations and chargebacks, and supported annual new product launches through samples, testing, QC, stock arrival and go-live.",

        tools:
            "Return-cause analysis, supplier reviews, customer evidence, packaging reviews, logistics-quality reviews, corrective-action tracking and product-design feedback.",

        result:
            "Returns reduced from ~12% to ~4% by CBM",

        resultDetail:
            "The improvement came from combined supplier, packaging, handling, product and logistics interventions rather than one isolated change.",

        learning:
            "Demonstrates end-to-end quality thinking: following failure from customer experience back through product, supplier, warehouse and delivery processes."

    },


    automation: {

        kicker:
            "AI-Enabled Operations • Optimise Outsourcing",

        title:
            "From leadership meeting transcript to management intelligence",

        summary:
            "A live workflow that converted recurring senior-leadership meeting information into structured AI-assisted reports and returned them to Microsoft Teams.",

        problem:
            "SLT Level 10 meetings generated transcripts that required repetitive manual review, structuring and reporting before the main issues, actions and insights could be shared consistently.",

        analysis:
            "The workflow needed to fit the existing Microsoft 365 environment, retrieve the right meeting and transcript information, apply a repeatable analysis structure, manage processing state and return the result to the same operating context.",

        action:
            "Built a Make.com workflow using SharePoint monitoring, HTTP/Microsoft Graph retrieval, iteration, meeting/transcript retrieval, OpenAI analysis, Markdown formatting, Teams delivery and Data Store checks/updates to control repeat processing.",

        tools:
            "Make.com, SharePoint, Microsoft Graph/HTTP, OpenAI, Markdown, Microsoft Teams, Make Data Store and structured reporting logic.",

        result:
            "Live workflow used on real SLT Level 10 meetings",

        resultDetail:
            "Converted a recurring manual reporting task into a repeatable workflow embedded in the existing leadership operating rhythm.",

        learning:
            "Demonstrates practical workflow automation and the ability to connect AI to a real operating need while keeping AI as one component of a wider business process."

    },


    manufacturing: {

        kicker:
            "Manufacturing Quality • Auto Springs East Africa",

        title:
            "Reducing U-bolt rejection",

        summary:
            "A manufacturing-quality improvement effort using structured quality methods to strengthen process control and reduce rejection.",

        problem:
            "U-bolt rejection performance required stronger process control, measurement discipline and structured analysis of recurring variation.",

        analysis:
            "Production quality performance was assessed through inspection data and structured quality tools to understand failure modes, measurement reliability and process conditions contributing to rejection.",

        action:
            "Applied production quality controls, SPC, PFMEA, MSA and corrective-action practices while working with production teams to strengthen forming controls, checking methods and defect prevention.",

        tools:
            "SPC, PFMEA, MSA, control plans, production inspection, corrective action and ISO 9001 quality documentation.",

        result:
            "U-bolt rejection reduced from ~4% to ~2%",

        resultDetail:
            "The improvement came from stronger process controls, measurement discipline and structured manufacturing-quality improvement.",

        learning:
            "Demonstrates an engineering-quality foundation and practical use of structured quality tools to produce measurable manufacturing improvement."

    },


    complaints: {

        kicker:
            "Quality Leadership • Tile & Carpet Centre",

        title:
            "Reducing customer complaints",

        summary:
            "A manufacturing-quality improvement effort that strengthened inspection, corrective action and production-quality discipline.",

        problem:
            "Customer complaints were running at an elevated level and required better control of recurring defects and more disciplined follow-through.",

        analysis:
            "Complaint patterns, production issues and inspection findings were used to identify recurring causes and where manufacturing-quality controls needed to be strengthened.",

        action:
            "Led quality inspection and corrective-action activity, worked with production teams on recurring defects, strengthened quality controls and maintained audit readiness.",

        tools:
            "Complaint analysis, production inspection, root-cause analysis, corrective action, quality audits and KEBS compliance controls.",

        result:
            "Customer complaints reduced from ~10% to ~5%",

        resultDetail:
            "The reduction was achieved while maintaining 100% KEBS audit compliance.",

        learning:
            "Demonstrates quality leadership, structured problem solving and the ability to convert customer-quality signals into production improvement."

    },


    sharepoint: {

        kicker:
            "Business Systems • Microsoft 365",

        title:
            "An internal operating system on SharePoint",

        summary:
            "An internal operations system on SharePoint, Power Automate and Microsoft Forms for the project register, weekly reporting, Monday meeting cadence, finance controls, dashboards and a decision log.",

        problem:
            "Project status, weekly reporting, meeting follow-up, finance checks and decisions were spread across files and messages. The team needed one place to run the week.",

        analysis:
            "The rhythm was already there: a project register, a Monday meeting, weekly reporting, finance controls and decisions that had to stay visible afterwards. The system had to follow that rhythm inside Microsoft 365, with forms for capture and flows for the repeatable handoffs.",

        action:
            "Directed Claude to build, test and deploy a SharePoint system, then put the project register, weekly reporting, Monday meeting cadence, finance controls, dashboards and decision log into use. Power Automate and Microsoft Forms carry the repeatable steps, and review stays with the people who own the decisions.",

        tools:
            "SharePoint, Power Automate, Microsoft Forms, dashboards, decision log, and Claude for the build, test and deployment under human review.",

        result:
            "One internal operating rhythm on Microsoft 365",

        resultDetail:
            "The project register, weekly reporting, Monday meeting cadence, finance controls, dashboards and decision log run from one SharePoint system.",

        learning:
            "Shows operating-system design inside Microsoft 365: cadence, controls, visibility and human review, with Claude used to build, test and deploy."

    },


    commandCenter: {

        kicker:
            "Departmental Operating Dashboard • The Adventure Challenge",

        title:
            "Supply Chain Command Center and daily CS monitoring dashboard",

        summary:
            "A departmental Google Sheets operating dashboard for KPI tracking and daily priorities, paired with a daily customer service monitoring dashboard and stock snapshot across Shopify, InfoPlus WMS and ShipBob.",

        problem:
            "Supply chain and customer service needed a shared view of KPIs, daily priorities, out-of-stock items, open orders and system blocks across Shopify, InfoPlus WMS and ShipBob, without waiting for a company-wide reporting rollout.",

        analysis:
            "The operating need was departmental visibility: a workbook Victor could use for his own work and KPIs, a department view he could share with Matt, and a daily stock and task snapshot customer service could check. KPI definitions were proposed with AI assistance and approved by Victor.",

        action:
            "Built the TAC Supply Chain Command Center in Google Sheets, with a Google Apps Script dashboard view on top of the workbook, history backfilled to the start of the role, eight approved company KPIs and a personal scorecard. Also built a daily customer service monitoring dashboard and posted a daily DTC stock snapshot covering out-of-stock items, open orders and site status across InfoPlus, ShipBob and the storefronts.",

        tools:
            "Google Sheets, Google Apps Script, Shopify, InfoPlus WMS, ShipBob, KPI scorecards, daily priorities and customer service stock snapshots.",

        result:
            "Departmental operating dashboard in current use",

        resultDetail:
            "The Supply Chain Command Center is the current departmental operating dashboard and has not yet rolled out company-wide.",

        learning:
            "Demonstrates practical operating-system design: turning live supply chain and customer service checks into a departmental visibility layer with clear scope boundaries."

    },


    dtc: {

        kicker:
            "Retail and DTC • Subscription brand",

        title:
            "Shopify inventory, SKU mapping and warehouse sync",

        summary:
            "SKU mapping and inventory sync between Shopify and the warehouse for a subscription DTC brand, with multichannel retail operations on the same product picture.",

        problem:
            "Subscription sales, retail channels and the warehouse each held product and stock records. Fulfilment needed one SKU map and a reliable sync into the warehouse.",

        analysis:
            "Shopify, the retail channels and the warehouse had to agree on which SKU was which. Inventory could then sync to the warehouse against that map, and multichannel retail could use the same product picture.",

        action:
            "Mapped SKUs between Shopify and the warehouse, set the inventory sync for the subscription brand, and kept multichannel retail operations on the same product and stock records.",

        tools:
            "Shopify, SKU mapping, warehouse inventory sync, subscription DTC operations and multichannel retail.",

        result:
            "Shopify, the warehouse and retail channels shared one SKU and inventory picture",

        resultDetail:
            "Subscription fulfilment and multichannel retail operations followed the same product map and warehouse sync.",

        learning:
            "Shows DTC and retail operations together: product structure, inventory discipline and the warehouse link behind subscription and multichannel sales."

    },


    aiOperations: {

        kicker:
            "Human-in-the-loop AI workflows • Supply chain and business operations",

        title:
            "AI-assisted supply chain and business operations",

        summary:
            "Practical human-in-the-loop AI workflows designed, configured and operated with Grok / Grok Bot, Claude (Anthropic) and ChatGPT (OpenAI). These tools support the work. They do not run operations autonomously, and Victor did not build the underlying platforms.",

        problem:
            "Omnichannel retail, 3PL coordination, customer service support and recurring operating work needed faster analysis, exception triage and structured follow-through, while keeping approval and verification with a person.",

        analysis:
            "The useful pattern was to match each assistant to the operating task: Grok / Grok Bot for day-to-day retail and 3PL coordination support, Claude inside self-hosted n8n assistants, and ChatGPT with connected tools and custom product-specification support for customer service.",

        action:
            "Uses Grok / Grok Bot workflows to support Walmart, Target, Amazon FBA, ShipBob, inventory reconciliation and exception triage. Configures Claude in self-hosted n8n for the VORA WhatsApp operations assistant and the automated AI intelligence briefing. Uses ChatGPT with MCP / connected tools for Trello work orders, and built a custom ChatGPT product-specification assistant so customer service could retrieve technical product information.",

        tools:
            "Grok / Grok Bot, Claude (Anthropic), ChatGPT (OpenAI), MCP / tool-use workflows, self-hosted n8n, WhatsApp, Trello, Tavily and human review checkpoints.",

        result:
            "Human-approved AI support across live operating work",

        resultDetail:
            "Outputs are reviewed before operational action. The work is workflow design, configuration and operation, not platform development and not autonomous business operations.",

        learning:
            "Demonstrates responsible AI use in operations: choosing the right assistant, connecting it to real tools and records, and keeping a person in the approval loop."

    }

};


/* =========================================================
   MODAL ELEMENTS
========================================================= */

const caseModal =
    document.getElementById(
        "caseModal"
    );


const caseModalPanel =
    caseModal
        ? caseModal.querySelector(
            ".case-modal-panel"
        )
        : null;


const caseModalKicker =
    document.getElementById(
        "caseModalKicker"
    );


const caseModalTitle =
    document.getElementById(
        "caseModalTitle"
    );


const caseModalSummary =
    document.getElementById(
        "caseModalSummary"
    );


const caseModalProblem =
    document.getElementById(
        "caseModalProblem"
    );


const caseModalAnalysis =
    document.getElementById(
        "caseModalAnalysis"
    );


const caseModalAction =
    document.getElementById(
        "caseModalAction"
    );


const caseModalTools =
    document.getElementById(
        "caseModalTools"
    );


const caseModalResult =
    document.getElementById(
        "caseModalResult"
    );


const caseModalResultDetail =
    document.getElementById(
        "caseModalResultDetail"
    );


const caseModalLearning =
    document.getElementById(
        "caseModalLearning"
    );


const caseModalContact =
    document.getElementById(
        "caseModalContact"
    );


const caseModalMedia =
    document.getElementById(
        "caseModalMedia"
    );


let lastModalTrigger =
    null;


let modalCloseTimer =
    null;


const MODAL_TRANSITION_MS =
    reducedMotion
        ? 0
        : 760;


/* =========================================================
   HELPER
========================================================= */

function setText(
    element,
    value
) {

    if (element) {

        element.textContent =
            value || "";

    }

}


/* =========================================================
   POPULATE CASE STUDY MODAL
========================================================= */

function populateCaseModal(
    caseKey
) {

    const data =
        caseStudyData[
            caseKey
        ];


    if (!data) {

        return false;

    }


    setText(
        caseModalKicker,
        data.kicker
    );


    setText(
        caseModalTitle,
        data.title
    );


    setText(
        caseModalSummary,
        data.summary
    );


    setText(
        caseModalProblem,
        data.problem
    );


    setText(
        caseModalAnalysis,
        data.analysis
    );


    setText(
        caseModalAction,
        data.action
    );


    setText(
        caseModalTools,
        data.tools
    );


    setText(
        caseModalResult,
        data.result
    );


    setText(
        caseModalResultDetail,
        data.resultDetail
    );


    setText(
        caseModalLearning,
        data.learning
    );


    if (caseModalMedia) {

        caseModalMedia.innerHTML =
            "";


        if (
            Array.isArray(
                data.gallery
            ) &&
            data.gallery.length
        ) {

            const gallery =
                document.createElement(
                    "div"
                );


            gallery.className =
                "china-gallery";


            data.gallery.forEach(
                item => {

                    const figure =
                        document.createElement(
                            "figure"
                        );


                    const image =
                        document.createElement(
                            "img"
                        );


                    image.src =
                        item.src;


                    image.alt =
                        item.alt ||
                        "Case study image";


                    image.loading =
                        "lazy";


                    figure.appendChild(
                        image
                    );


                    gallery.appendChild(
                        figure
                    );

                }
            );


            caseModalMedia.appendChild(
                gallery
            );


            caseModalMedia.hidden =
                false;

        } else {

            caseModalMedia.hidden =
                true;

        }

    }


    return true;

}


/* =========================================================
   OPEN CASE STUDY
========================================================= */

function openCaseModal(
    caseKey,
    trigger
) {

    if (
        !caseModal ||
        !caseModalPanel
    ) {

        return;

    }


    if (
        !populateCaseModal(
            caseKey
        )
    ) {

        return;

    }


    if (modalCloseTimer) {

        window.clearTimeout(
            modalCloseTimer
        );


        modalCloseTimer =
            null;

    }


    lastModalTrigger =
        trigger ||
        document.activeElement;


    caseModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "modal-open"
    );


    requestAnimationFrame(
        () => {

            requestAnimationFrame(
                () => {

                    caseModal.classList.add(
                        "open"
                    );


                    caseModalPanel.focus(
                        {
                            preventScroll: true
                        }
                    );

                }
            );

        }
    );

}


/* =========================================================
   COMPLETE MODAL CLOSE
========================================================= */

function completeModalClose(
    restoreFocus
) {

    if (!caseModal) {

        return;

    }


    caseModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "modal-open"
    );


    if (
        restoreFocus &&
        lastModalTrigger &&
        typeof lastModalTrigger.focus ===
            "function"
    ) {

        lastModalTrigger.focus(
            {
                preventScroll: true
            }
        );

    }


    lastModalTrigger =
        null;


    modalCloseTimer =
        null;

}


/* =========================================================
   CLOSE CASE STUDY
========================================================= */

function closeCaseModal(
    options = {}
) {

    if (!caseModal) {

        return;

    }


    const {
        restoreFocus = true
    } = options;


    if (
        !caseModal.classList.contains(
            "open"
        )
    ) {

        return;

    }


    caseModal.classList.remove(
        "open"
    );


    if (modalCloseTimer) {

        window.clearTimeout(
            modalCloseTimer
        );

    }


    if (
        MODAL_TRANSITION_MS === 0
    ) {

        completeModalClose(
            restoreFocus
        );

        return;

    }


    modalCloseTimer =
        window.setTimeout(
            () => {

                completeModalClose(
                    restoreFocus
                );

            },
            MODAL_TRANSITION_MS
        );

}


/* =========================================================
   CASE STUDY TRIGGERS
========================================================= */

document
    .querySelectorAll(
        "[data-case]"
    )
    .forEach(
        trigger => {


            trigger.addEventListener(
                "click",
                event => {

                    const nestedLink =
                        event.target.closest("a");


                    if (
                        nestedLink &&
                        trigger.contains(
                            nestedLink
                        )
                    ) {

                        event.preventDefault();

                    }


                    openCaseModal(
                        trigger.dataset.case,
                        trigger
                    );

                }
            );


            if (
                trigger.getAttribute(
                    "role"
                ) ===
                "button"
            ) {

                trigger.addEventListener(
                    "keydown",
                    event => {

                        if (
                            event.key ===
                                "Enter" ||
                            event.key ===
                                " "
                        ) {

                            event.preventDefault();


                            openCaseModal(
                                trigger.dataset.case,
                                trigger
                            );

                        }

                    }
                );

            }

        }
    );


/* =========================================================
   MODAL CLOSE CONTROLS
========================================================= */

document
    .querySelectorAll(
        "[data-close-modal]"
    )
    .forEach(
        control => {

            control.addEventListener(
                "click",
                () => {

                    closeCaseModal();

                }
            );

        }
    );


if (caseModalContact) {

    caseModalContact.addEventListener(
        "click",
        () => {

            closeCaseModal(
                {
                    restoreFocus: false
                }
            );

        }
    );

}


/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key !==
            "Escape"
        ) {
            return;
        }


        if (
            caseModal &&
            caseModal.classList.contains(
                "open"
            )
        ) {

            closeCaseModal();

            return;

        }


        if (
            mainNav &&
            mainNav.classList.contains(
                "open"
            )
        ) {

            closeMobileMenu({
                returnFocus: true
            });

        }

    }
);


/* =========================================================
   PARTICLE BACKGROUND
========================================================= */

const canvas =
    document.getElementById(
        "particleCanvas"
    );


if (
    canvas &&
    !reducedMotion
) {

    const ctx =
        canvas.getContext(
            "2d"
        );


    if (ctx) {

        let width = 0;
        let height = 0;
        let pixelRatio = 1;
        let particles = [];
        let animationFrame = null;
        let resizeTimer = null;


        const pointer = {

            x: null,
            y: null,
            innerRadius: 48,
            outerRadius: 145

        };


        const palette = {

            blue:
                [
                    22,
                    116,
                    168
                ],

            teal:
                [
                    22,
                    140,
                    133
                ],

            amber:
                [
                    213,
                    148,
                    50
                ]

        };


        function pointerFade(
            x,
            y
        ) {

            if (
                pointer.x === null ||
                pointer.y === null
            ) {

                return 1;

            }


            const dx =
                x -
                pointer.x;


            const dy =
                y -
                pointer.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (
                distance <=
                pointer.innerRadius
            ) {

                return 0;

            }


            if (
                distance >=
                pointer.outerRadius
            ) {

                return 1;

            }


            return (
                (
                    distance -
                    pointer.innerRadius
                )
                /
                (
                    pointer.outerRadius -
                    pointer.innerRadius
                )
            );

        }


        class Particle {

            constructor() {

                this.reset();

            }


            reset() {

                this.x =
                    Math.random() *
                    width;


                this.y =
                    Math.random() *
                    height;


                this.radius =
                    Math.random() *
                    1.25 +
                    0.75;


                this.speedX =
                    (
                        Math.random() -
                        0.5
                    ) *
                    0.12;


                this.speedY =
                    (
                        Math.random() -
                        0.5
                    ) *
                    0.12;


                this.opacity =
                    Math.random() *
                    0.14 +
                    0.10;


                const tone =
                    Math.random();


                if (
                    tone >
                    0.84
                ) {

                    this.tone =
                        "teal";

                } else if (
                    tone >
                    0.73
                ) {

                    this.tone =
                        "amber";

                } else {

                    this.tone =
                        "blue";

                }

            }


            update() {

                this.x +=
                    this.speedX;


                this.y +=
                    this.speedY;


                if (
                    this.x <
                    -20
                ) {

                    this.x =
                        width +
                        20;

                }


                if (
                    this.x >
                    width +
                    20
                ) {

                    this.x =
                        -20;

                }


                if (
                    this.y <
                    -20
                ) {

                    this.y =
                        height +
                        20;

                }


                if (
                    this.y >
                    height +
                    20
                ) {

                    this.y =
                        -20;

                }

            }


            draw() {

                const fade =
                    pointerFade(
                        this.x,
                        this.y
                    );


                const alpha =
                    this.opacity *
                    fade;


                if (
                    alpha <=
                    0.005
                ) {

                    return;

                }


                const [
                    r,
                    g,
                    b
                ] =
                    palette[
                        this.tone
                    ];


                ctx.beginPath();


                ctx.arc(
                    this.x,
                    this.y,
                    this.radius,
                    0,
                    Math.PI * 2
                );


                ctx.fillStyle =
                    `rgba(${r}, ${g}, ${b}, ${alpha})`;


                ctx.fill();

            }

        }


        function createParticles() {

            particles = [];


            const area =
                width *
                height;


            const base =
                width <
                760
                    ? 24
                    : 42;


            const scaled =
                Math.round(
                    area /
                    42000
                );


            const count =
                Math.max(
                    base,
                    Math.min(
                        width <
                        760
                            ? 34
                            : 64,
                        scaled
                    )
                );


            for (
                let i = 0;
                i < count;
                i += 1
            ) {

                particles.push(
                    new Particle()
                );

            }

        }


        function connectParticles() {

            const maxDistance =
                width <
                760
                    ? 95
                    : 128;


            for (
                let i = 0;
                i < particles.length;
                i += 1
            ) {

                for (
                    let j = i + 1;
                    j < particles.length;
                    j += 1
                ) {

                    const a =
                        particles[i];


                    const b =
                        particles[j];


                    const dx =
                        a.x -
                        b.x;


                    const dy =
                        a.y -
                        b.y;


                    const distance =
                        Math.sqrt(
                            dx * dx +
                            dy * dy
                        );


                    if (
                        distance >=
                        maxDistance
                    ) {

                        continue;

                    }


                    const fade =
                        Math.min(
                            pointerFade(
                                a.x,
                                a.y
                            ),
                            pointerFade(
                                b.x,
                                b.y
                            )
                        );


                    if (
                        fade <=
                        0.01
                    ) {

                        continue;

                    }


                    const opacity =
                        (
                            1 -
                            distance /
                            maxDistance
                        )
                        *
                        0.095
                        *
                        fade;


                    ctx.beginPath();


                    ctx.moveTo(
                        a.x,
                        a.y
                    );


                    ctx.lineTo(
                        b.x,
                        b.y
                    );


                    ctx.strokeStyle =
                        `rgba(22, 116, 168, ${opacity})`;


                    ctx.lineWidth =
                        0.65;


                    ctx.stroke();

                }

            }

        }


        function resizeCanvas() {

            width =
                window.innerWidth;


            height =
                window.innerHeight;


            pixelRatio =
                Math.min(
                    window.devicePixelRatio ||
                    1,
                    2
                );


            canvas.width =
                Math.round(
                    width *
                    pixelRatio
                );


            canvas.height =
                Math.round(
                    height *
                    pixelRatio
                );


            canvas.style.width =
                `${width}px`;


            canvas.style.height =
                `${height}px`;


            ctx.setTransform(
                pixelRatio,
                0,
                0,
                pixelRatio,
                0,
                0
            );


            createParticles();

        }


        function animateParticles() {

            ctx.clearRect(
                0,
                0,
                width,
                height
            );


            particles.forEach(
                particle => {

                    particle.update();

                    particle.draw();

                }
            );


            connectParticles();


            animationFrame =
                requestAnimationFrame(
                    animateParticles
                );

        }


        const finePointer =
            window.matchMedia(
                "(hover: hover) and (pointer: fine)"
            );


        if (
            finePointer.matches
        ) {

            window.addEventListener(
                "mousemove",
                event => {

                    pointer.x =
                        event.clientX;


                    pointer.y =
                        event.clientY;

                },
                {
                    passive: true
                }
            );


            document.addEventListener(
                "mouseleave",
                () => {

                    pointer.x =
                        null;


                    pointer.y =
                        null;

                }
            );

        }


        window.addEventListener(
            "resize",
            () => {

                window.clearTimeout(
                    resizeTimer
                );


                resizeTimer =
                    window.setTimeout(
                        resizeCanvas,
                        160
                    );

            }
        );


        document.addEventListener(
            "visibilitychange",
            () => {

                if (
                    document.hidden
                ) {

                    if (
                        animationFrame
                    ) {

                        cancelAnimationFrame(
                            animationFrame
                        );

                    }

                } else {

                    if (
                        animationFrame
                    ) {

                        cancelAnimationFrame(
                            animationFrame
                        );

                    }


                    animateParticles();

                }

            }
        );


        resizeCanvas();

        animateParticles();

    }

}


/* =========================================================
   DESKTOP RESIZE CLEANUP
========================================================= */

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth >
                768 &&
            mainNav
        ) {

            closeMobileMenu();

        }

    }
);


/* =========================================================
   PORTFOLIO V3 INTERACTIONS
========================================================= */

const expandProjects = document.getElementById("expandProjects");
const projectLibrary = document.getElementById("projectLibrary");

if (expandProjects && projectLibrary) {

    expandProjects.addEventListener("click", () => {

        const expanded = expandProjects.getAttribute("aria-expanded") === "true";
        const compactLibrary = window.matchMedia("(max-width: 768px)").matches;

        projectLibrary.classList.toggle("is-expanded", !expanded);

        projectLibrary.querySelectorAll(".project-card").forEach(card => {
            card.hidden = expanded ? card.dataset.extra === "true" : false;
        });

        if (!expanded) {
            projectLibrary.querySelectorAll(".project-card").forEach((card, index) => {
                if (compactLibrary || index > 1) {
                    card.dataset.extra = "true";
                }
            });
        }

        expandProjects.setAttribute("aria-expanded", String(!expanded));
        expandProjects.textContent = expanded
            ? "Explore all automation projects"
            : "Show fewer projects";

    });

}


const copyEmail = document.getElementById("copyEmail");

if (copyEmail) {

    copyEmail.addEventListener("click", async () => {

        try {
            await navigator.clipboard.writeText("vicakoyo2@gmail.com");
            copyEmail.textContent = "Copied";
        } catch (error) {
            copyEmail.textContent = "Copy failed";
        }

    });

}


const operatingFramework = document.getElementById("operatingFramework");

if (operatingFramework) {

    if (reducedMotion || !("IntersectionObserver" in window)) {
        operatingFramework.classList.add("is-visible");
    } else {
        operatingFramework.classList.add("is-armed");
        const frameworkObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    operatingFramework.classList.add("is-visible");
                    frameworkObserver.disconnect();
                }
            });
        }, { threshold: 0.35 });

        frameworkObserver.observe(operatingFramework);
    }

}


if (mobileMenuButton) {

    mobileMenuButton.addEventListener("click", event => {
        const open = mobileMenuButton.getAttribute("aria-expanded") === "true";
        mobileMenuButton.setAttribute(
            "aria-label",
            open ? "Close navigation menu" : "Open navigation menu"
        );

        if (event.detail > 0) {
            mobileMenuButton.blur();
        }
    });

}


const chinaPhotosToggle = document.getElementById("chinaPhotosToggle");
const chinaFeature = document.getElementById("work-china");

if (chinaPhotosToggle && chinaFeature) {
    chinaPhotosToggle.addEventListener("click", () => {
        const open = chinaFeature.classList.toggle("photos-open");
        chinaPhotosToggle.setAttribute("aria-expanded", String(open));
        chinaPhotosToggle.textContent = open ? "Hide photographs" : "View 3 photographs";
    });
}


document.addEventListener("click", event => {
    const toggle = event.target.closest(".gallery-details-toggle");
    if (!toggle) {
        return;
    }

    const details = document.getElementById(toggle.getAttribute("aria-controls"));
    if (!details) {
        return;
    }

    const open = details.hidden;
    details.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
});


const earlierExperienceToggle = document.getElementById("earlierExperienceToggle");
const earlierExperience = document.getElementById("earlierExperience");

if (earlierExperienceToggle && earlierExperience) {
    earlierExperienceToggle.addEventListener("click", () => {
        const open = earlierExperience.hidden;
        earlierExperience.hidden = !open;
        earlierExperienceToggle.setAttribute("aria-expanded", String(open));
        earlierExperienceToggle.textContent = open ? "Hide earlier experience" : "Expand earlier experience";
    });
}


const savingsBars = document.getElementById("savingsBars");

if (savingsBars) {

    const showBars = () => {
        savingsBars.classList.add("is-visible");
        savingsBars.classList.remove("is-armed");
    };

    if (reducedMotion || !("IntersectionObserver" in window)) {
        showBars();
    } else {
        savingsBars.classList.add("is-armed");
        const barsObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    showBars();
                    barsObserver.disconnect();
                }
            });
        }, { threshold: 0.35 });
        barsObserver.observe(savingsBars);
        window.setTimeout(showBars, 2400);
    }

}


const journey = document.getElementById("order-journey");
const journeySteps = journey ? journey.querySelectorAll(".journey-steps li") : [];
const journeyMaps = journey ? journey.querySelectorAll(".journey-map") : [];
const journeyCounts = journey ? journey.querySelectorAll("[data-count]") : [];

function formatJourneyCount(node, value) {
    const prefix = node.getAttribute("data-prefix") || "";
    const suffix = node.getAttribute("data-suffix") || "";
    const rounded = Math.round(value);
    const text = rounded >= 1000 ? rounded.toLocaleString("en-GB") : String(rounded);
    node.textContent = prefix + text + suffix;
}

function setJourneyProgress(progress) {

    const clamped = Math.min(1, Math.max(0, progress));

    journeyMaps.forEach(map => {
        const draw = map.querySelector(".journey-draw");
        const parcel = map.querySelector(".journey-parcel");
        if (!draw) {
            return;
        }
        const length = draw.getTotalLength();
        draw.style.strokeDasharray = String(length);
        draw.style.strokeDashoffset = String(length * (1 - clamped));
        if (parcel) {
            const point = draw.getPointAtLength(length * clamped);
            parcel.setAttribute("transform", "translate(" + point.x + " " + point.y + ")");
        }
    });

    const active = Math.min(journeySteps.length - 1, Math.floor(clamped * journeySteps.length));

    journeySteps.forEach((step, index) => {
        step.classList.toggle("is-active", clamped > 0 && index <= active);
    });

    journeyCounts.forEach(node => {
        const target = Number(node.getAttribute("data-count") || "0");
        const stage = node.closest("li");
        const stageIndex = stage ? Number(stage.getAttribute("data-stage") || "0") : 0;
        const local = Math.min(1, Math.max(0, clamped * journeySteps.length - stageIndex));
        formatJourneyCount(node, target * local);
    });

}

function completeJourney() {
    setJourneyProgress(1);
    journeyCounts.forEach(node => {
        formatJourneyCount(node, Number(node.getAttribute("data-count") || "0"));
    });
    journeySteps.forEach(step => step.classList.add("is-active"));
    if (journey) {
        journey.classList.add("journey-complete");
        journey.classList.remove("is-armed");
    }
}

if (journey) {

    if (reducedMotion) {
        completeJourney();
    } else {
        journey.classList.add("is-armed");
        setJourneyProgress(0);

        let journeyTick = 0;
        let journeyDone = false;

        const updateJourney = () => {
            journeyTick = 0;
            if (journeyDone) {
                return;
            }
            const rect = journey.getBoundingClientRect();
            const start = window.innerHeight * 0.78;
            const travel = Math.max(1, rect.height - window.innerHeight * 0.35);
            const progress = (start - rect.top) / travel;
            setJourneyProgress(progress);
            if (progress >= 1) {
                journeyDone = true;
                completeJourney();
            }
        };

        const scheduleJourney = () => {
            if (journeyTick) {
                return;
            }
            journeyTick = window.requestAnimationFrame(updateJourney);
        };

        window.addEventListener("scroll", scheduleJourney, { passive: true });
        window.addEventListener("resize", scheduleJourney);
        updateJourney();
        window.setTimeout(() => {
            if (!journeyDone) {
                journeyDone = true;
                completeJourney();
            }
        }, 8000);
    }

}


const towerScenarios = {
    inventory: {
        title: "Projected stock cover below target",
        data: "Sample inventory and demand figures",
        analysis: "Review demand, inbound shipments and supplier lead times.",
        decision: "Confirm replenishment or reallocate available stock.",
        outcome: "Stock availability returns to the sample target."
    },
    retail: {
        title: "Retail channel stock mismatch",
        data: "Sample retail and warehouse availability figures",
        analysis: "Compare channel demand with warehouse and store stock.",
        decision: "Approve a transfer or hold the order for review.",
        outcome: "The sample order is allocated without overselling."
    },
    invoicing: {
        title: "Purchase order does not match the work order",
        data: "Sample work order, purchase order and price list",
        analysis: "Check customer, products, agreed prices and duplicates.",
        decision: "Hold the draft invoice for human approval.",
        outcome: "Only a validated draft proceeds to review."
    }
};

const towerTabs = document.querySelectorAll(".tower-tabs [data-scenario]");
const towerPanel = document.getElementById("tower-panel");

if (towerTabs.length && towerPanel) {
    towerTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const scenario = towerScenarios[tab.dataset.scenario];
            if (!scenario) {
                return;
            }

            towerTabs.forEach(item => {
                item.setAttribute("aria-selected", String(item === tab));
            });

            towerPanel.setAttribute("aria-labelledby", tab.id);
            document.getElementById("towerTitle").textContent = scenario.title;
            document.getElementById("towerData").textContent = scenario.data;
            document.getElementById("towerAnalysis").textContent = scenario.analysis;
            document.getElementById("towerDecision").textContent = scenario.decision;
            document.getElementById("towerOutcome").textContent = scenario.outcome;
        });
    });
}
