const translations = {
  en: {
    createAccount: "Create your account", authJoinIntro: "Join a community making good food go further.",
    authLoginIntro: "Pick up where your good work left off.", newToFoodCycle: "New to FoodCycle?",
    alreadyAtTable: "Already at the table?", roleDonor: "Food donor",
    roleNgo: "NGO / community kitchen", roleVolunteer: "Volunteer",
    shareLittle: "Share a little", goesLongWay: "It goes a long way", freshFromTable: "FRESH FROM THE TABLE",
    madeWithCare: "Made with care.", passedWithLove: "Passed on with love.", nothingWasted: "Nothing wasted",
    everythingShared: "Everything shared", rippleCaption: "A SMALL ACT, A RIPPLE OF CHANGE",
    goodFoodNeighbours: "GOOD FOOD, GOOD NEIGHBOURS", wasteLessShareMore: "WASTE LESS, SHARE MORE",
    foodcyclePromise: "THE FOODCYCLE PROMISE", growingTogether: "GROWING<br>TOGETHER", footerCredit: "© 2030 FOODCYCLE · SCR PROJECT",
    mealIllustration: "Illustration of a shared meal", ourMission: "Our mission", filterDonations: "Filter donations",
    close: "Close", quantityUnit: "Quantity unit", foodExample: "e.g. Fresh vegetable pulao",
    locationExample: "Neighbourhood or public pickup point", allergenExample: "Please list known allergens and storage details.",
    categoryPrepared: "Prepared meal", categoryProduce: "Produce", categoryBakery: "Bakery", categoryDairy: "Dairy",
    categoryPackaged: "Packaged", categoryOther: "Other", unitKg: "kg", unitPortions: "portions",
    listingSingular: "listing", listingPlural: "listings", listingsShared: "community listings",
    noSearchResults: "No listings match that search yet.",
    noListings: "No listings just yet. Your first share could start something good.",
    collectBy: "Collect by", pickupTimeUnknown: "Pickup time to be confirmed", yourListing: "your listing",
    communityShare: "community share", claimListing: "Claim listing", signInToClaim: "Sign in to claim",
    markStatus: "Mark", statusAvailable: "AVAILABLE", statusMatched: "MATCHED",
    statusPickupScheduled: "PICKUP SCHEDULED", statusCollected: "COLLECTED", statusInTransit: "IN TRANSIT",
    statusDelivered: "DELIVERED", statusCompleted: "COMPLETED", statusCancelled: "CANCELLED",
    loadingListings: "Finding good food nearby…", impactUnavailable: "Impact numbers are temporarily unavailable.",
    signedOut: "You’ve signed out. See you again soon.", signInToShare: "Sign in first to share a listing.",
    donorOnly: "Only donor accounts can publish a food listing.", loginWelcome: "Welcome",
    donationUpdated: "Donation updated", listingLive: "Your listing is live. Thank you for sharing!",
    sessionRestoreFailed: "Could not restore your session. Refresh to try again.",
    errorGeneric: "Something went wrong. Please try again.", errorSession: "Session expired. Refresh and try again.",
    errorName: "Please enter a name of 1–80 characters.", errorEmail: "Enter a valid email address.",
    errorPassword: "Password must be between 10 and 128 characters.", errorRole: "Choose a supported account type.",
    errorDuplicateEmail: "An account with that email already exists.",
    errorCredentials: "Email or password is incorrect.", errorLogin: "Sign in to share a surplus listing.",
    errorNgoLogin: "Sign in with an NGO account to claim food.", errorDonorPermission: "Only donor accounts can create listings.",
    errorNgoPermission: "Only NGO accounts can claim donations.", errorNotAvailable: "This listing is no longer available.",
    errorNoPermission: "Only the claiming NGO can update this delivery.", errorDonationMissing: "Donation not found.",
    errorStatusComplete: "There are no further delivery steps.", errorFoodName: "Food name is required (100 characters max).",
    errorCategory: "Choose a valid food category.", errorLocation: "Pickup location is required (160 characters max).",
    errorNotes: "Notes must be 500 characters or fewer.",     errorQuantity: "Quantity must be greater than 0 and no more than 10,000.",
    errorUnit: "Choose kg or portions.", errorDates: "Enter valid preparation and pickup dates.",
    errorDateOrder: "Preparation must be in the past and pickup must be in the future.",
    pageTitle: "FoodCycle — good food, going further",
    pageDescription: "FoodCycle brings surplus food to nearby communities, reducing waste one thoughtful handoff at a time.",
    growingCircle: "A growing circle",
    mainNavigation: "Main navigation", openMenu: "Open menu", closeMenu: "Close menu",
    signOutLabel: "Sign out", roleLabelDonor: "food donor", roleLabelNgo: "NGO / community kitchen",
    roleLabelVolunteer: "volunteer",
    navHow: "How it works", navImpact: "Our impact", navCommunity: "Community", languageLabel: "Choose language",
    signIn: "Sign in", shareFood: "Share food ↗", eyebrow: "A little less waste. A lot more good.",
    heroTitle: "Good food<br>deserves <em>another</em><br>table.",
    heroDescription: "We connect surplus food with the people and neighbourhoods who can use it. Simple to share, meaningful to receive.",
    startSharing: "Start sharing ↗", seeHow: "See how it works", communityNote: "of people choosing to care",
    impactEyebrow: "THE GOOD WE DO, TOGETHER", impactTitle: "Small handoffs.<br><em>Real change.</em>",
    impactDescription: "Every rescued portion is a little more care circulating in our community. Here’s the impact we’re growing together.",
    foodRescued: "FOOD RESCUED", foodRescuedNote: "Good food, finding a good home.",
    mealsShared: "MEALS SHARED", mealsNote: "An estimate from completed handoffs.",
    carbonAvoided: "CO₂ AVOIDED · EST.", carbonNote: "Estimated from food rescued.",
    methodNote: "Impact estimates use 0.4 kg per meal and 2.5 kg CO₂e per kg of food. These are indicative research assumptions, not measured emissions.",
    howEyebrow: "THOUGHTFULLY SIMPLE", howTitle: "Three steps to a <em>fuller table.</em>",
    howDescription: "A little coordination is all it takes to turn surplus into something wonderful.",
    stepOneTitle: "List what you have", stepOneBody: "Add a few details about your surplus and when it’s ready for pickup.",
    stepTwoTitle: "A neighbour claims it", stepTwoBody: "Local organisations can find your listing and coordinate a handoff.",
    stepThreeTitle: "Good food goes further", stepThreeBody: "Follow each handoff as it moves from pickup to a shared meal.",
    listingsEyebrow: "HAPPENING AROUND YOU", listingsTitle: "A table with <em>room for more.</em>",
    listSurplus: "List a surplus ＋", searchPlaceholder: "Search food or neighbourhood…",
    filterAll: "All listings", filterAvailable: "Available", filterMatched: "Matched",
    listingFoot: "Sharing starts with one of us.", communityTitle: "A kinder way to<br>make <em>good things grow.</em>",
    communityDescription: "Built with care by the Engineering Student Research Committee — for neighbours, community kitchens and a future with less waste.",
    joinCommunity: "Be part of it ↗", footerTagline: "Save food, save lives, build a sustainable future.",
    loading: "Finding good food nearby…", welcome: "WELCOME TO THE TABLE", yourName: "Your name", email: "Email address",
    password: "Password", passwordHint: "Use at least 10 characters.", accountType: "I’m joining as",
    goodFood: "GOOD FOOD, GOING FURTHER", shareSurplusTitle: "Share a surplus.",
    shareSurplusIntro: "A few details help a neighbour get it to the right table.",
    foodName: "What food do you have?", category: "Category", quantity: "Quantity",
    preparedAt: "Prepared / available at", pickupBy: "Please collect by", pickupLocation: "Pickup location",
    allergenNotes: "Ingredients, allergens or notes",
    safetyNotice: "Only share food you believe is safe. This community listing is not a food safety inspection or guarantee. Please disclose known allergens and storage details.",
    publishListing: "Publish listing ↗"
  },
  kn: {
    navHow: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ", navImpact: "ನಮ್ಮ ಪ್ರಭಾವ", navCommunity: "ಸಮುದಾಯ", languageLabel: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ", signIn: "ಲಾಗಿನ್", shareFood: "ಆಹಾರ ಹಂಚಿ",
    eyebrow: "ಸ್ವಲ್ಪ ಕಡಿಮೆ ವ್ಯರ್ಥ. ಹೆಚ್ಚು ಒಳ್ಳೆಯದು.", heroTitle: "ಒಳ್ಳೆಯ ಆಹಾರಕ್ಕೆ<br><em>ಇನ್ನೊಂದು</em><br>ಮೇಜು ಬೇಕು.", heroDescription: "ಉಳಿದ ಆಹಾರವನ್ನು ಬಳಸಬಹುದಾದ ಜನರು ಮತ್ತು ನೆರೆಹೊರೆಯವರೊಂದಿಗೆ ನಾವು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ. ಹಂಚಿಕೊಳ್ಳಲು ಸರಳ, ಸ್ವೀಕರಿಸಲು ಅರ್ಥಪೂರ್ಣ.",
    startSharing: "ಹಂಚಿಕೊಳ್ಳಲು ಪ್ರಾರಂಭಿಸಿ", seeHow: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ನೋಡಿ", communityNote: "ಕಾಳಜಿ ವಹಿಸುವ ಜನರ ವಲಯ", impactEyebrow: "ನಾವು ಒಟ್ಟಿಗೆ ಮಾಡುವ ಒಳ್ಳೆಯದು", impactTitle: "ಸಣ್ಣ ಹಂಚಿಕೆಗಳು.<br><em>ನಿಜವಾದ ಬದಲಾವಣೆ.</em>",
    impactDescription: "ಉಳಿಸಿದ ಪ್ರತಿಯೊಂದು ಆಹಾರವೂ ನಮ್ಮ ಸಮುದಾಯದಲ್ಲಿ ಕಾಳಜಿಯನ್ನು ಹರಡುತ್ತದೆ.", foodRescued: "ಉಳಿಸಿದ ಆಹಾರ", foodRescuedNote: "ಒಳ್ಳೆಯ ಆಹಾರಕ್ಕೆ ಒಳ್ಳೆಯ ಮನೆ.", mealsShared: "ಹಂಚಿದ ಊಟ", mealsNote: "ಪೂರ್ಣಗೊಂಡ ವಿತರಣೆಯ ಅಂದಾಜು.", carbonAvoided: "ಅಂದಾಜು CO₂ ಕಡಿತ", carbonNote: "ಉಳಿಸಿದ ಆಹಾರದ ಆಧಾರದ ಅಂದಾಜು.",
    methodNote: "ಅಂದಾಜು: ಪ್ರತಿ ಊಟಕ್ಕೆ 0.4 ಕೆಜಿ, ಪ್ರತಿ ಕೆಜಿ ಆಹಾರಕ್ಕೆ 2.5 ಕೆಜಿ CO₂e. ಇವು ಸಂಶೋಧನಾ ಊಹೆಗಳು; ನೇರ ಅಳತೆಗಳಲ್ಲ.", howEyebrow: "ಸರಳವಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ", howTitle: "ಮೂರು ಹಂತಗಳಲ್ಲಿ <em>ಪೂರ್ಣ ಊಟದ ಮೇಜು.</em>",
    howDescription: "ಹೆಚ್ಚುವರಿ ಆಹಾರವನ್ನು ಹಂಚಲು ಸ್ವಲ್ಪ ಸಮನ್ವಯ ಸಾಕು.", stepOneTitle: "ನಿಮ್ಮ ಆಹಾರವನ್ನು ಪಟ್ಟಿ ಮಾಡಿ", stepOneBody: "ಉಳಿದ ಆಹಾರ ಮತ್ತು ತೆಗೆದುಕೊಂಡು ಹೋಗುವ ಸಮಯವನ್ನು ತಿಳಿಸಿ.", stepTwoTitle: "ನೆರೆಹೊರೆಯ ಸಂಸ್ಥೆ ಸ್ವೀಕರಿಸುತ್ತದೆ", stepTwoBody: "ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ಪಟ್ಟಿಯನ್ನು ಕಂಡು ಸಂಗ್ರಹಿಸಲು ವ್ಯವಸ್ಥೆ ಮಾಡಬಹುದು.", stepThreeTitle: "ಆಹಾರ ಇನ್ನಷ್ಟು ಜನರಿಗೆ", stepThreeBody: "ಸಂಗ್ರಹದಿಂದ ವಿತರಣೆಯವರೆಗೆ ಪ್ರತಿ ಹಂತವನ್ನು ನೋಡಿ.",
    listingsEyebrow: "ನಿಮ್ಮ ಸುತ್ತಮುತ್ತ ನಡೆಯುತ್ತಿದೆ", listingsTitle: "ಇನ್ನಷ್ಟು ಜನರಿಗೆ <em>ಮೇಜಿನಲ್ಲಿ ಜಾಗ.</em>", listSurplus: "ಹೆಚ್ಚುವರಿ ಆಹಾರ ಪಟ್ಟಿ", searchPlaceholder: "ಆಹಾರ ಅಥವಾ ಪ್ರದೇಶ ಹುಡುಕಿ…", filterAll: "ಎಲ್ಲಾ ಪಟ್ಟಿಗಳು", filterAvailable: "ಲಭ್ಯವಿದೆ", filterMatched: "ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
    listingFoot: "ಹಂಚಿಕೆ ನಮ್ಮಲ್ಲೊಬ್ಬರಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.", communityTitle: "ಒಳ್ಳೆಯದನ್ನು ಬೆಳೆಸುವ<br><em>ಕರುಣೆಯ ಮಾರ್ಗ.</em>", communityDescription: "ಇಂಜಿನಿಯರಿಂಗ್ ವಿದ್ಯಾರ್ಥಿ ಸಂಶೋಧನಾ ಸಮಿತಿಯ ಪ್ರೀತಿಯ ಯೋಜನೆ — ನೆರೆಹೊರೆಯವರು, ಸಮುದಾಯ ಅಡುಗೆಮನೆಗಳು ಮತ್ತು ಕಡಿಮೆ ವ್ಯರ್ಥದ ಭವಿಷ್ಯಕ್ಕಾಗಿ.",
    joinCommunity: "ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ", footerTagline: "ಆಹಾರ ಉಳಿಸಿ, ಜೀವ ಉಳಿಸಿ, ಸುಸ್ಥಿರ ಭವಿಷ್ಯ ನಿರ್ಮಿಸಿ.", loading: "ಹತ್ತಿರದ ಆಹಾರ ಹುಡುಕಲಾಗುತ್ತಿದೆ…", welcome: "ಆಹ್ವಾನ", yourName: "ನಿಮ್ಮ ಹೆಸರು", email: "ಇಮೇಲ್ ವಿಳಾಸ", password: "ಪಾಸ್‌ವರ್ಡ್",
    passwordHint: "ಕನಿಷ್ಠ 10 ಅಕ್ಷರ ಬಳಸಿ.", accountType: "ನಾನು ಸೇರುತ್ತಿರುವ ಪಾತ್ರ", goodFood: "ಒಳ್ಳೆಯ ಆಹಾರ, ಇನ್ನಷ್ಟು ದೂರ", shareSurplusTitle: "ಹೆಚ್ಚುವರಿ ಆಹಾರ ಹಂಚಿ.", shareSurplusIntro: "ಸರಿಯಾದ ಮೇಜಿಗೆ ತಲುಪಲು ಕೆಲವು ವಿವರಗಳನ್ನು ನೀಡಿ.", foodName: "ಯಾವ ಆಹಾರ ಇದೆ?", category: "ವರ್ಗ",
    quantity: "ಪ್ರಮಾಣ", preparedAt: "ತಯಾರಿಸಿದ / ಲಭ್ಯ ಸಮಯ", pickupBy: "ತೆಗೆದುಕೊಂಡು ಹೋಗುವ ಕೊನೆಯ ಸಮಯ", pickupLocation: "ಸಂಗ್ರಹ ಸ್ಥಳ", allergenNotes: "ಪದಾರ್ಥಗಳು, ಅಲರ್ಜಿ ಅಥವಾ ಟಿಪ್ಪಣಿ", safetyNotice: "ಸುರಕ್ಷಿತವೆಂದು ಭಾವಿಸುವ ಆಹಾರವನ್ನಷ್ಟೇ ಹಂಚಿ. ಈ ಸಮುದಾಯ ಪಟ್ಟಿ ಆಹಾರ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ ಅಥವಾ ಖಾತರಿ ಅಲ್ಲ. ತಿಳಿದಿರುವ ಅಲರ್ಜಿ ಮತ್ತು ಸಂಗ್ರಹ ವಿವರ ನೀಡಿ.", publishListing: "ಪಟ್ಟಿ ಪ್ರಕಟಿಸಿ",
    createAccount: "ಖಾತೆ ತೆರೆಯಿರಿ", authJoinIntro: "ಒಳ್ಳೆಯ ಆಹಾರವನ್ನು ಇನ್ನಷ್ಟು ಜನರಿಗೆ ತಲುಪಿಸುವ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿ.", authLoginIntro: "ನಿಮ್ಮ ಒಳ್ಳೆಯ ಕೆಲಸವನ್ನು ಮುಂದುವರಿಸಿ.", newToFoodCycle: "FoodCycleಗೆ ಹೊಸಬರೇ?", alreadyAtTable: "ಈಗಾಗಲೇ ನಮ್ಮೊಂದಿಗಿದ್ದೀರಾ?", roleDonor: "ಆಹಾರ ದಾನಿ", roleNgo: "NGO / ಸಮುದಾಯ ಅಡುಗೆಮನೆ", roleVolunteer: "ಸ್ವಯಂಸೇವಕ",
    shareLittle: "ಸ್ವಲ್ಪ ಹಂಚಿಕೊಳ್ಳಿ", goesLongWay: "ಇದು ಬಹಳ ದೂರ ಸಾಗುತ್ತದೆ", freshFromTable: "ತಾಜಾ ಆಹಾರ",
    madeWithCare: "ಕಾಳಜಿಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ.", passedWithLove: "ಪ್ರೀತಿಯಿಂದ ಹಂಚಲಾಗಿದೆ.", nothingWasted: "ಏನೂ ವ್ಯರ್ಥವಿಲ್ಲ",
    everythingShared: "ಎಲ್ಲವೂ ಹಂಚಿಕೆ", rippleCaption: "ಸಣ್ಣ ಕೆಲಸ, ಬದಲಾವಣೆಯ ಅಲೆ",
    goodFoodNeighbours: "ಒಳ್ಳೆಯ ಆಹಾರ, ಒಳ್ಳೆಯ ನೆರೆಹೊರೆಯವರು", wasteLessShareMore: "ವ್ಯರ್ಥ ಕಡಿಮೆ, ಹಂಚಿಕೆ ಹೆಚ್ಚು",
    foodcyclePromise: "FOODCYCLEನ ಭರವಸೆ", growingTogether: "ಒಟ್ಟಿಗೆ<br>ಬೆಳೆಯೋಣ", footerCredit: "© 2030 FOODCYCLE · SCR ಯೋಜನೆ",
    mealIllustration: "ಹಂಚಿದ ಊಟದ ಚಿತ್ರ", ourMission: "ನಮ್ಮ ಧ್ಯೇಯ", filterDonations: "ಆಹಾರ ದೇಣಿಗೆಗಳನ್ನು ವಿಂಗಡಿಸಿ",
    close: "ಮುಚ್ಚಿ", quantityUnit: "ಪ್ರಮಾಣದ ಘಟಕ", foodExample: "ಉದಾ: ತಾಜಾ ತರಕಾರಿ ಪುಲಾವ್",
    locationExample: "ಪ್ರದೇಶ ಅಥವಾ ಸಾರ್ವಜನಿಕ ಸಂಗ್ರಹ ಸ್ಥಳ", allergenExample: "ತಿಳಿದಿರುವ ಅಲರ್ಜಿ ಮತ್ತು ಸಂಗ್ರಹ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
    categoryPrepared: "ತಯಾರಿಸಿದ ಊಟ", categoryProduce: "ಹಣ್ಣು ಮತ್ತು ತರಕಾರಿ", categoryBakery: "ಬೇಕರಿ", categoryDairy: "ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು",
    categoryPackaged: "ಪ್ಯಾಕ್ ಮಾಡಿದ ಆಹಾರ", categoryOther: "ಇತರೆ", unitKg: "ಕೆಜಿ", unitPortions: "ಊಟದ ಪಾಲುಗಳು",
    listingSingular: "ಪಟ್ಟಿ", listingPlural: "ಪಟ್ಟಿಗಳು", listingsShared: "ಸಮುದಾಯ ಪಟ್ಟಿಗಳು",
    noSearchResults: "ಈ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಪಟ್ಟಿ ಇಲ್ಲ.",
    noListings: "ಇನ್ನೂ ಯಾವುದೇ ಪಟ್ಟಿ ಇಲ್ಲ. ನಿಮ್ಮ ಮೊದಲ ಹಂಚಿಕೆ ಒಳ್ಳೆಯ ಆರಂಭವಾಗಬಹುದು.",
    collectBy: "ಸಂಗ್ರಹಿಸಿ", pickupTimeUnknown: "ಸಂಗ್ರಹ ಸಮಯ ಇನ್ನೂ ತಿಳಿದಿಲ್ಲ", yourListing: "ನಿಮ್ಮ ಪಟ್ಟಿ",
    communityShare: "ಸಮುದಾಯ ಹಂಚಿಕೆ", claimListing: "ಪಟ್ಟಿಯನ್ನು ಸ್ವೀಕರಿಸಿ", signInToClaim: "ಸ್ವೀಕರಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ",
    markStatus: "ಸ್ಥಿತಿಯನ್ನು ಬದಲಿಸಿ", statusAvailable: "ಲಭ್ಯವಿದೆ", statusMatched: "ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
    statusPickupScheduled: "ಸಂಗ್ರಹ ನಿಗದಿಯಾಗಿದೆ", statusCollected: "ಸಂಗ್ರಹಿಸಲಾಗಿದೆ", statusInTransit: "ದಾರಿಯಲ್ಲಿದೆ",
    statusDelivered: "ತಲುಪಿಸಲಾಗಿದೆ", statusCompleted: "ಪೂರ್ಣಗೊಂಡಿದೆ", statusCancelled: "ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ",
    loadingListings: "ಹತ್ತಿರದ ಒಳ್ಳೆಯ ಆಹಾರವನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ…", impactUnavailable: "ಪರಿಣಾಮದ ಅಂಕಿಅಂಶಗಳು ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ.",
    signedOut: "ನೀವು ಲಾಗ್‌ಔಟ್ ಆಗಿದ್ದೀರಿ. ಮತ್ತೆ ಭೇಟಿಯಾಗೋಣ.", signInToShare: "ಪಟ್ಟಿ ಹಂಚಲು ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ.",
    donorOnly: "ಆಹಾರ ದಾನಿ ಖಾತೆಗಳು ಮಾತ್ರ ಪಟ್ಟಿಯನ್ನು ಪ್ರಕಟಿಸಬಹುದು.", loginWelcome: "ಸ್ವಾಗತ",
    donationUpdated: "ದೇಣಿಗೆಯ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ", listingLive: "ನಿಮ್ಮ ಪಟ್ಟಿ ಪ್ರಕಟವಾಗಿದೆ. ಹಂಚಿಕೊಂಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದ!",
    sessionRestoreFailed: "ನಿಮ್ಮ ಸೆಷನ್ ಮರುಸ್ಥಾಪಿಸಲು ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    errorGeneric: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", errorSession: "ಸೆಷನ್ ಅವಧಿ ಮುಗಿದಿದೆ. ಪುಟವನ್ನು ನವೀಕರಿಸಿ.",
    errorName: "1–80 ಅಕ್ಷರಗಳ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.", errorEmail: "ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
    errorPassword: "ಪಾಸ್‌ವರ್ಡ್ 10–128 ಅಕ್ಷರಗಳಿರಬೇಕು.", errorRole: "ಬೆಂಬಲಿತ ಖಾತೆ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    errorDuplicateEmail: "ಈ ಇಮೇಲ್‌ನಲ್ಲಿ ಈಗಾಗಲೇ ಖಾತೆಯಿದೆ.", errorCredentials: "ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.",
    errorLogin: "ಆಹಾರ ಪಟ್ಟಿಯನ್ನು ಹಂಚಲು ಲಾಗಿನ್ ಮಾಡಿ.", errorNgoLogin: "ಆಹಾರ ಸ್ವೀಕರಿಸಲು NGO ಖಾತೆಯಿಂದ ಲಾಗಿನ್ ಮಾಡಿ.",
    errorDonorPermission: "ದಾನಿ ಖಾತೆಗಳು ಮಾತ್ರ ಆಹಾರ ಪಟ್ಟಿಗಳನ್ನು ರಚಿಸಬಹುದು.", errorNgoPermission: "NGO ಖಾತೆಗಳು ಮಾತ್ರ ದೇಣಿಗೆಯನ್ನು ಸ್ವೀಕರಿಸಬಹುದು.",
    errorNotAvailable: "ಈ ಪಟ್ಟಿ ಈಗ ಲಭ್ಯವಿಲ್ಲ.", errorNoPermission: "ಸ್ವೀಕರಿಸಿದ NGO ಮಾತ್ರ ವಿತರಣೆಯನ್ನು ನವೀಕರಿಸಬಹುದು.",
    errorDonationMissing: "ದೇಣಿಗೆ ಪತ್ತೆಯಾಗಲಿಲ್ಲ.", errorStatusComplete: "ಮುಂದಿನ ವಿತರಣಾ ಹಂತಗಳಿಲ್ಲ.",
    errorFoodName: "ಆಹಾರದ ಹೆಸರು ಅಗತ್ಯ (ಗರಿಷ್ಠ 100 ಅಕ್ಷರಗಳು).", errorCategory: "ಸರಿಯಾದ ಆಹಾರ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    errorLocation: "ಸಂಗ್ರಹ ಸ್ಥಳ ಅಗತ್ಯ (ಗರಿಷ್ಠ 160 ಅಕ್ಷರಗಳು).", errorNotes: "ಟಿಪ್ಪಣಿಗಳು 500 ಅಕ್ಷರಗಳಿಗಿಂತ ಕಡಿಮೆ ಇರಲಿ.",
    errorQuantity: "ಪ್ರಮಾಣ 0ಕ್ಕಿಂತ ಹೆಚ್ಚು ಮತ್ತು 10,000ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಲಿ.", errorUnit: "ಕೆಜಿ ಅಥವಾ ಊಟದ ಪಾಲುಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    errorDates: "ತಯಾರಿ ಮತ್ತು ಸಂಗ್ರಹದ ಸರಿಯಾದ ದಿನಾಂಕಗಳನ್ನು ನಮೂದಿಸಿ.", errorDateOrder: "ತಯಾರಿ ಸಮಯ ಕಳೆದಿರಬೇಕು ಮತ್ತು ಸಂಗ್ರಹ ಸಮಯ ಭವಿಷ್ಯದಲ್ಲಿರಬೇಕು.",
    pageTitle: "FoodCycle — ಒಳ್ಳೆಯ ಆಹಾರ, ಇನ್ನಷ್ಟು ಜನರಿಗೆ",
    pageDescription: "ಹೆಚ್ಚುವರಿ ಆಹಾರವನ್ನು ಹತ್ತಿರದ ಸಮುದಾಯಗಳೊಂದಿಗೆ ಹಂಚಿ, ವ್ಯರ್ಥವನ್ನು ಕಡಿಮೆ ಮಾಡಿ.",
    growingCircle: "ಬೆಳೆಯುತ್ತಿರುವ ಸಮುದಾಯ",
    mainNavigation: "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಶನ್", openMenu: "ಮೆನು ತೆರೆಯಿರಿ", closeMenu: "ಮೆನು ಮುಚ್ಚಿ",
    signOutLabel: "ಲಾಗ್‌ಔಟ್", roleLabelDonor: "ಆಹಾರ ದಾನಿ", roleLabelNgo: "NGO / ಸಮುದಾಯ ಅಡುಗೆಮನೆ", roleLabelVolunteer: "ಸ್ವಯಂಸೇವಕ",
    startSharing: "ಹಂಚಿಕೊಳ್ಳಲು ಪ್ರಾರಂಭಿಸಿ ↗", listSurplus: "ಹೆಚ್ಚುವರಿ ಆಹಾರ ಪಟ್ಟಿ ＋",
    publishListing: "ಪಟ್ಟಿ ಪ್ರಕಟಿಸಿ ↗", joinCommunity: "ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ ↗",
    searchPlaceholder: "ಆಹಾರ ಅಥವಾ ಪ್ರದೇಶ ಹುಡುಕಿ…", loading: "ಹತ್ತಿರದ ಆಹಾರ ಹುಡುಕಲಾಗುತ್ತಿದೆ…"
  },
  hi: {
    navHow: "यह कैसे काम करता है", navImpact: "हमारा प्रभाव", navCommunity: "समुदाय", languageLabel: "भाषा चुनें", signIn: "साइन इन", shareFood: "खाना साझा करें",
    eyebrow: "थोड़ी कम बर्बादी। बहुत ज्यादा भलाई।", heroTitle: "अच्छे खाने को<br><em>एक और</em><br>मेज़ मिलनी चाहिए।", heroDescription: "हम अतिरिक्त भोजन को उन लोगों और पड़ोस से जोड़ते हैं जिन्हें इसकी ज़रूरत है। साझा करना आसान, पाना सार्थक।",
    startSharing: "साझा करना शुरू करें", seeHow: "जानें यह कैसे काम करता है", communityNote: "परवाह करने वाले लोगों का दायरा", impactEyebrow: "मिलकर किया गया अच्छा काम", impactTitle: "छोटी मदद।<br><em>असली बदलाव।</em>",
    impactDescription: "बचाया गया हर भोजन हमारे समुदाय में देखभाल का एक नया अवसर है।", foodRescued: "बचाया गया भोजन", foodRescuedNote: "अच्छे खाने को अच्छा घर मिला।", mealsShared: "साझा भोजन", mealsNote: "पूरी हुई डिलीवरी का अनुमान।", carbonAvoided: "अनुमानित CO₂ बचत", carbonNote: "बचाए गए भोजन पर आधारित अनुमान।",
    methodNote: "अनुमान: प्रति भोजन 0.4 किग्रा और प्रति किग्रा भोजन 2.5 किग्रा CO₂e। ये शोध-आधारित मान्यताएँ हैं, मापे गए उत्सर्जन नहीं।", howEyebrow: "सोच-समझकर आसान", howTitle: "तीन कदमों में <em>भरी हुई मेज़।</em>",
    howDescription: "अतिरिक्त भोजन को साझा करने के लिए बस थोड़ा तालमेल चाहिए।", stepOneTitle: "अपना अतिरिक्त भोजन जोड़ें", stepOneBody: "भोजन और उसे लेने के समय की जानकारी दें।", stepTwoTitle: "पड़ोस की संस्था स्वीकार करे", stepTwoBody: "स्थानीय संस्थाएँ सूची देखकर लेने का इंतज़ाम कर सकती हैं।", stepThreeTitle: "अच्छा भोजन आगे बढ़े", stepThreeBody: "पिकअप से डिलीवरी तक हर चरण देखें।",
    listingsEyebrow: "आपके आस-पास", listingsTitle: "मेज़ पर <em>और लोगों के लिए जगह।</em>", listSurplus: "अतिरिक्त भोजन जोड़ें", searchPlaceholder: "खाना या इलाका खोजें…", filterAll: "सभी सूचियाँ", filterAvailable: "उपलब्ध", filterMatched: "स्वीकार किया",
    listingFoot: "साझा करने की शुरुआत हममें से किसी एक से होती है।", communityTitle: "अच्छी चीज़ें उगाने का<br><em>दयालु तरीका।</em>", communityDescription: "इंजीनियरिंग छात्र अनुसंधान समिति की पहल — पड़ोसियों, सामुदायिक रसोई और कम बर्बादी वाले भविष्य के लिए।",
    joinCommunity: "हमसे जुड़ें", footerTagline: "खाना बचाएँ, जीवन बचाएँ, टिकाऊ भविष्य बनाएँ।", loading: "आस-पास अच्छा खाना खोज रहे हैं…", welcome: "स्वागत है", yourName: "आपका नाम", email: "ईमेल पता", password: "पासवर्ड",
    passwordHint: "कम से कम 10 अक्षर रखें।", accountType: "मैं इस रूप में जुड़ रहा/रही हूँ", goodFood: "अच्छा खाना, और आगे", shareSurplusTitle: "अतिरिक्त भोजन साझा करें।", shareSurplusIntro: "सही मेज़ तक पहुँचाने के लिए कुछ जानकारी दें।", foodName: "आपके पास कौन-सा खाना है?", category: "श्रेणी",
    quantity: "मात्रा", preparedAt: "बनाया / उपलब्ध होने का समय", pickupBy: "कृपया इस समय तक ले जाएँ", pickupLocation: "पिकअप स्थान", allergenNotes: "सामग्री, एलर्जी या नोट", safetyNotice: "केवल वही भोजन साझा करें जिसे आप सुरक्षित मानते हैं। यह सूची खाद्य सुरक्षा जाँच या गारंटी नहीं है। ज्ञात एलर्जी और भंडारण जानकारी दें।", publishListing: "सूची प्रकाशित करें",
    createAccount: "अपना खाता बनाएँ", authJoinIntro: "अच्छे भोजन को आगे पहुँचाने वाले समुदाय से जुड़ें।", authLoginIntro: "अपने अच्छे काम को वहीं से आगे बढ़ाएँ।", newToFoodCycle: "FoodCycle पर नए हैं?", alreadyAtTable: "पहले से हमारे साथ हैं?", roleDonor: "भोजन दाता", roleNgo: "NGO / सामुदायिक रसोई", roleVolunteer: "स्वयंसेवक",
    shareLittle: "थोड़ा साझा करें", goesLongWay: "इससे बहुत फर्क पड़ता है", freshFromTable: "ताज़ा भोजन",
    madeWithCare: "प्यार से बनाया।", passedWithLove: "प्यार से आगे बढ़ाया।", nothingWasted: "कुछ भी बर्बाद नहीं",
    everythingShared: "सब कुछ साझा", rippleCaption: "छोटी कोशिश, बदलाव की लहर",
    goodFoodNeighbours: "अच्छा खाना, अच्छे पड़ोसी", wasteLessShareMore: "कम बर्बादी, ज्यादा साझेदारी",
    foodcyclePromise: "FOODCYCLE का वादा", growingTogether: "साथ<br>बढ़ते हुए", footerCredit: "© 2030 FOODCYCLE · SCR परियोजना",
    mealIllustration: "साझा भोजन का चित्र", ourMission: "हमारा उद्देश्य", filterDonations: "भोजन सूची फ़िल्टर करें",
    close: "बंद करें", quantityUnit: "मात्रा की इकाई", foodExample: "जैसे: ताज़ा सब्ज़ी पुलाव",
    locationExample: "इलाका या सार्वजनिक पिकअप स्थान", allergenExample: "ज्ञात एलर्जी और भंडारण की जानकारी लिखें।",
    categoryPrepared: "तैयार भोजन", categoryProduce: "फल और सब्ज़ियाँ", categoryBakery: "बेकरी", categoryDairy: "डेयरी",
    categoryPackaged: "पैक किया हुआ", categoryOther: "अन्य", unitKg: "किग्रा", unitPortions: "परोसने की मात्रा",
    listingSingular: "सूची", listingPlural: "सूचियाँ", listingsShared: "सामुदायिक सूचियाँ",
    noSearchResults: "इस खोज से मेल खाती कोई सूची नहीं मिली।",
    noListings: "अभी कोई सूची नहीं है। आपकी पहली साझेदारी अच्छी शुरुआत हो सकती है।",
    collectBy: "इस समय तक लें", pickupTimeUnknown: "पिकअप का समय तय नहीं है", yourListing: "आपकी सूची",
    communityShare: "सामुदायिक साझेदारी", claimListing: "सूची स्वीकार करें", signInToClaim: "स्वीकार करने के लिए साइन इन करें",
    markStatus: "स्थिति बदलें", statusAvailable: "उपलब्ध", statusMatched: "स्वीकार किया गया",
    statusPickupScheduled: "पिकअप तय हुआ", statusCollected: "ले लिया गया", statusInTransit: "रास्ते में",
    statusDelivered: "पहुंचाया गया", statusCompleted: "पूरा हुआ", statusCancelled: "रद्द किया गया",
    loadingListings: "आस-पास अच्छा खाना खोज रहे हैं…", impactUnavailable: "प्रभाव के आँकड़े अभी उपलब्ध नहीं हैं।",
    signedOut: "आप साइन आउट हो गए हैं। फिर मिलेंगे।", signInToShare: "सूची साझा करने के लिए पहले साइन इन करें।",
    donorOnly: "केवल दाता खाते भोजन सूची प्रकाशित कर सकते हैं।", loginWelcome: "स्वागत है",
    donationUpdated: "दान की स्थिति अपडेट हुई", listingLive: "आपकी सूची प्रकाशित हो गई। साझा करने के लिए धन्यवाद!",
    sessionRestoreFailed: "आपका सत्र वापस नहीं मिला। फिर से कोशिश करें।",
    errorGeneric: "कुछ गलत हुआ। कृपया फिर कोशिश करें।", errorSession: "सत्र समाप्त हो गया। पेज रीफ़्रेश करें।",
    errorName: "1–80 अक्षरों में नाम लिखें।", errorEmail: "सही ईमेल पता दर्ज करें।",
    errorPassword: "पासवर्ड 10–128 अक्षरों का होना चाहिए।", errorRole: "समर्थित खाता प्रकार चुनें।",
    errorDuplicateEmail: "इस ईमेल से खाता पहले से मौजूद है।", errorCredentials: "ईमेल या पासवर्ड गलत है।",
    errorLogin: "अतिरिक्त भोजन सूची साझा करने के लिए साइन इन करें.", errorNgoLogin: "भोजन लेने के लिए NGO खाते से साइन इन करें।",
    errorDonorPermission: "केवल दाता खाते भोजन सूची बना सकते हैं।", errorNgoPermission: "केवल NGO खाते दान स्वीकार कर सकते हैं।",
    errorNotAvailable: "यह सूची अब उपलब्ध नहीं है।", errorNoPermission: "केवल दावा करने वाला NGO इस डिलीवरी को अपडेट कर सकता है।",
    errorDonationMissing: "दान नहीं मिला।", errorStatusComplete: "आगे की डिलीवरी के चरण नहीं हैं।",
    errorFoodName: "भोजन का नाम ज़रूरी है (अधिकतम 100 अक्षर)।", errorCategory: "मान्य भोजन श्रेणी चुनें।",
    errorLocation: "पिकअप स्थान ज़रूरी है (अधिकतम 160 अक्षर)।", errorNotes: "नोट 500 अक्षरों से कम रखें।",
    errorQuantity: "मात्रा 0 से अधिक और 10,000 से कम होनी चाहिए।", errorUnit: "किग्रा या परोसने की मात्रा चुनें।",
    errorDates: "तैयारी और पिकअप की सही तारीख़ें दर्ज करें।", errorDateOrder: "तैयारी अतीत में और पिकअप भविष्य में होना चाहिए।",
    pageTitle: "FoodCycle — अच्छा खाना, आगे तक",
    pageDescription: "अतिरिक्त भोजन को आस-पास के समुदायों तक पहुँचाएँ और बर्बादी कम करें।",
    growingCircle: "बढ़ता हुआ समुदाय",
    mainNavigation: "मुख्य नेविगेशन", openMenu: "मेन्यू खोलें", closeMenu: "मेन्यू बंद करें",
    signOutLabel: "साइन आउट", roleLabelDonor: "भोजन दाता", roleLabelNgo: "NGO / सामुदायिक रसोई", roleLabelVolunteer: "स्वयंसेवक",
    startSharing: "साझा करना शुरू करें ↗", listSurplus: "अतिरिक्त भोजन जोड़ें ＋",
    publishListing: "सूची प्रकाशित करें ↗", joinCommunity: "हमसे जुड़ें ↗",
    searchPlaceholder: "खाना या इलाका खोजें…", loading: "आस-पास अच्छा खाना खोज रहे हैं…"
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const csrfMeta = $('meta[name="csrf-token"]');
let csrfToken = csrfMeta.content;
let currentUser = null;
let activeStatus = "";
let authMode = "login";
let currentLanguage = localStorage.getItem("foodcycle-language") || "en";
let donationsRequestId = 0;
let statsRequestId = 0;

const localeCodes = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" };
const statusKeys = {
  AVAILABLE: "statusAvailable",
  MATCHED: "statusMatched",
  "PICKUP SCHEDULED": "statusPickupScheduled",
  COLLECTED: "statusCollected",
  "IN TRANSIT": "statusInTransit",
  DELIVERED: "statusDelivered",
  COMPLETED: "statusCompleted",
  CANCELLED: "statusCancelled"
};
const categoryKeys = {
  "Prepared meal": "categoryPrepared",
  Produce: "categoryProduce",
  Bakery: "categoryBakery",
  Dairy: "categoryDairy",
  Packaged: "categoryPackaged",
  Other: "categoryOther"
};

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function localizedError(message) {
  const errorKeys = {
    "Something went wrong. Please try again.": "errorGeneric",
    "Session expired. Refresh and try again.": "errorSession",
    "Please enter a name of 1–80 characters.": "errorName",
    "Enter a valid email address.": "errorEmail",
    "Password must be between 10 and 128 characters.": "errorPassword",
    "Choose a supported account type.": "errorRole",
    "An account with that email already exists.": "errorDuplicateEmail",
    "Email or password is incorrect.": "errorCredentials",
    "Sign in to share a surplus listing.": "errorLogin",
    "Sign in with an NGO account to claim food.": "errorNgoLogin",
    "Only donor accounts can create listings.": "errorDonorPermission",
    "Only NGO accounts can claim donations.": "errorNgoPermission",
    "This listing is no longer available.": "errorNotAvailable",
    "Only the claiming NGO can update this delivery.": "errorNoPermission",
    "Donation not found.": "errorDonationMissing",
    "There are no further delivery steps.": "errorStatusComplete",
    "Food name is required (100 characters max).": "errorFoodName",
    "Choose a valid food category.": "errorCategory",
    "Pickup location is required (160 characters max).": "errorLocation",
    "Notes must be 500 characters or fewer.": "errorNotes",
    "Quantity must be greater than 0 and no more than 10,000.": "errorQuantity",
    "Choose kg or portions.": "errorUnit",
    "Enter valid preparation and pickup dates.": "errorDates",
    "Preparation must be in the past and pickup must be in the future.": "errorDateOrder"
  };
  return errorKeys[message] ? t(errorKeys[message]) : message || t("errorGeneric");
}

function translate(language) {
  currentLanguage = translations[language] ? language : "en";
  localStorage.setItem("foodcycle-language", currentLanguage);
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = "ltr";
  $("#language").value = currentLanguage;
  $$("[data-i18n]").forEach((el) => {
    const value = t(el.dataset.i18n);
    if (value) el.innerHTML = value;
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    const value = t(el.dataset.i18nPlaceholder);
    if (value) el.placeholder = value;
  });
  $$("[data-i18n-aria-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel));
  });
  $$("[data-i18n-content]").forEach((el) => {
    el.setAttribute("content", t(el.dataset.i18nContent));
  });
  $("#menu-toggle").setAttribute(
    "aria-label",
    t($("#menu-toggle").getAttribute("aria-expanded") === "true" ? "closeMenu" : "openMenu")
  );
  if ($("#auth-title")) setAuthMode(authMode);
  if (currentUser) updateAccountButton();
  loadDonations();
  loadStats();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type === "error" ? "error" : ""}`;
  toast.textContent = message;
  $("#toast-region").append(toast);
  window.setTimeout(() => toast.remove(), 4200);
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.method && options.method !== "GET" ? { "X-CSRF-Token": csrfToken } : {}),
      ...options.headers
    }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(localizedError(payload.error));
  if (payload.csrf_token) {
    csrfToken = payload.csrf_token;
    csrfMeta.content = csrfToken;
  }
  return payload;
}

function formatDeadline(value) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return t("pickupTimeUnknown");
  return `${t("collectBy")} ${date.toLocaleString(localeCodes[currentLanguage], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}`;
}

function renderDonation(item) {
  const statusClass = item.status === "AVAILABLE" ? "available" : item.status === "COMPLETED" ? "completed" : "";
  const translatedStatus = t(statusKeys[item.status] || "statusAvailable");
  let action = "";
  if (item.status === "AVAILABLE" && currentUser?.role === "ngo") {
    action = `<button class="listing-action" data-action="claim" data-id="${item.id}">${escapeHTML(t("claimListing"))} ↗</button>`;
  } else if (item.is_claimed_by_me && NEXT_STEP[item.status]) {
    action = `<button class="listing-action" data-action="advance" data-id="${item.id}">${escapeHTML(t("markStatus"))} ${escapeHTML(t(statusKeys[NEXT_STEP[item.status]]))} ↗</button>`;
  } else if (item.status === "AVAILABLE" && !currentUser) {
    action = `<button class="listing-action" data-action="signin">${escapeHTML(t("signInToClaim"))} ↗</button>`;
  } else {
    action = `<button class="listing-action" disabled>${escapeHTML(translatedStatus)}</button>`;
  }
  const notes = item.notes ? `<p class="listing-notes">${escapeHTML(item.notes)}</p>` : "";
  return `<article class="listing-card">
    <div class="listing-card-top"><span class="listing-category">${escapeHTML(t(categoryKeys[item.category]) || item.category)}</span><span class="status-tag ${statusClass}">${escapeHTML(translatedStatus)}</span></div>
    <h3>${escapeHTML(item.food_name)}</h3>
    <div class="listing-details"><span>◉ ${escapeHTML(item.quantity)} ${escapeHTML(item.unit === "portions" ? t("unitPortions") : t("unitKg"))}</span><span>◷ ${escapeHTML(formatDeadline(item.pickup_by))}</span></div>
    <p class="listing-location"><span>⌖</span>${escapeHTML(item.location)}</p>${notes}
    <div class="listing-footer"><span class="donor-name">${escapeHTML(item.donor_name)} · ${escapeHTML(item.is_mine ? t("yourListing") : t("communityShare"))}</span>${action}</div>
  </article>`;
}

const NEXT_STEP = {
  "MATCHED": "PICKUP SCHEDULED",
  "PICKUP SCHEDULED": "COLLECTED",
  "COLLECTED": "IN TRANSIT",
  "IN TRANSIT": "DELIVERED",
  "DELIVERED": "COMPLETED"
};

async function loadDonations() {
  const requestId = ++donationsRequestId;
  const grid = $("#listings-grid");
  const query = new URLSearchParams();
  const search = $("#search-input").value.trim();
  if (search) query.set("q", search);
  if (activeStatus) query.set("status", activeStatus);
  try {
    const { donations } = await api(`/api/donations?${query.toString()}`);
    if (requestId !== donationsRequestId) return;
    $("#listing-count").textContent = `${donations.length} ${t(donations.length === 1 ? "listingSingular" : "listingPlural")}`;
    if (!donations.length) {
      grid.innerHTML = `<div class="empty-state"><span class="empty-icon">✳</span><p>${escapeHTML(t(search ? "noSearchResults" : "noListings"))}</p></div>`;
      return;
    }
    grid.innerHTML = donations.map(renderDonation).join("");
  } catch (error) {
    if (requestId !== donationsRequestId) return;
    grid.innerHTML = `<div class="empty-state"><p>${escapeHTML(localizedError(error.message))}</p></div>`;
  }
}

async function loadStats() {
  const requestId = ++statsRequestId;
  try {
    const stats = await api("/api/stats");
    if (requestId !== statsRequestId) return;
    $("#rescued-kg").textContent = Number(stats.rescued_kg).toLocaleString(localeCodes[currentLanguage]);
    $("#meals-count").textContent = Number(stats.meals_estimate).toLocaleString(localeCodes[currentLanguage]);
    $("#carbon-kg").textContent = Number(stats.co2_kg_estimate).toLocaleString(localeCodes[currentLanguage]);
    const percentage = stats.listings ? Math.min(100, Math.round(stats.rescued_kg / Math.max(stats.available_kg + stats.rescued_kg, 1) * 100)) : 0;
    $("#rescued-bar").style.width = `${percentage}%`;
    const listingCount = Number(stats.listings);
    $("#community-count").textContent = listingCount === 0
      ? t("growingCircle")
      : `${listingCount.toLocaleString(localeCodes[currentLanguage])} ${t(listingCount === 1 ? "listingSingular" : "listingPlural")}`;
  } catch {
    if (requestId !== statsRequestId) return;
    showToast(t("impactUnavailable"), "error");
  }
}

function updateAccountButton() {
  const button = $("#account-button");
  if (currentUser) {
    button.textContent = currentUser.name.split(/\s+/)[0];
    const roleLabel = t({
      donor: "roleLabelDonor",
      ngo: "roleLabelNgo",
      volunteer: "roleLabelVolunteer"
    }[currentUser.role] || "roleLabelDonor");
    button.title = `${currentUser.name} · ${roleLabel} — ${t("signOutLabel")}`;
    button.setAttribute("aria-label", `${t("signOutLabel")} ${currentUser.name}`);
  } else {
    button.textContent = t("signIn");
    button.title = "";
    button.setAttribute("aria-label", t("signIn"));
  }
}

function setUser(user) {
  currentUser = user;
  updateAccountButton();
  loadDonations();
}

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "register";
  const language = translations[currentLanguage];
  $("#auth-title").textContent = registering ? language.createAccount || "Create your account" : language.signIn || "Sign in";
  $("#auth-intro").textContent = registering
    ? language.authJoinIntro || "Join a community making good food go further."
    : language.authLoginIntro || "Pick up where your good work left off.";
  $("#auth-submit").textContent = registering ? language.createAccount || "Create account" : language.signIn || "Sign in";
  $("#name-field").hidden = !registering;
  $("#role-field").hidden = !registering;
  $("#auth-name").required = registering;
  $("#auth-password").autocomplete = registering ? "new-password" : "current-password";
  $("#auth-switch-copy").textContent = registering
    ? language.alreadyAtTable || "Already at the table?"
    : language.newToFoodCycle || "New to FoodCycle?";
  $("#auth-switch").textContent = registering ? language.signIn || "Sign in" : language.createAccount || "Create an account";
}

function localDateTime(date) {
  const adjusted = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return adjusted.toISOString().slice(0, 16);
}

function openListingModal() {
  if (!currentUser) {
    setAuthMode("login");
    $("#auth-modal").showModal();
    showToast(t("signInToShare"));
    return;
  }
  if (currentUser.role !== "donor" && currentUser.role !== "admin") {
    showToast(t("donorOnly"), "error");
    return;
  }
  const now = new Date();
  const pickup = new Date(now.getTime() + 4 * 60 * 60 * 1000);
  $("#prepared-at").value = localDateTime(now);
  $("#pickup-by").value = localDateTime(pickup);
  $("#prepared-at").max = localDateTime(now);
  $("#pickup-by").min = localDateTime(now);
  $("#listing-modal").showModal();
}

$("#language").addEventListener("change", (event) => translate(event.target.value));
$("#account-button").addEventListener("click", async () => {
  if (currentUser) {
    try {
      await api("/api/logout", { method: "POST", body: JSON.stringify({}) });
      setUser(null);
      showToast(t("signedOut"));
    } catch (error) {
      showToast(localizedError(error.message), "error");
    }
    return;
  }
  setAuthMode("login");
  $("#auth-modal").showModal();
});
$("#auth-switch").addEventListener("click", () => setAuthMode(authMode === "login" ? "register" : "login"));
$("#auth-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formElement = event.currentTarget;
  const form = new FormData(formElement);
  const body = Object.fromEntries(form.entries());
  try {
    const result = await api(authMode === "register" ? "/api/register" : "/api/login", {
      method: "POST",
      body: JSON.stringify(body)
    });
    setUser(result.user);
    $("#auth-modal").close();
    formElement.reset();
    showToast(`${t("loginWelcome")}${result.user.name ? `, ${result.user.name.split(/\s+/)[0]}` : ""}!`);
  } catch (error) {
    showToast(localizedError(error.message), "error");
  }
});
$("#new-listing-button").addEventListener("click", openListingModal);
$("#listings-grid").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.dataset.action === "signin") {
    setAuthMode("login");
    $("#auth-modal").showModal();
    return;
  }
  const endpoint = button.dataset.action === "claim"
    ? `/api/donations/${button.dataset.id}/claim`
    : `/api/donations/${button.dataset.id}/advance`;
  try {
    const result = await api(endpoint, { method: "POST", body: JSON.stringify({}) });
    showToast(`${t("donationUpdated")}: ${t(statusKeys[result.status] || "statusAvailable").toLowerCase()}.`);
    await Promise.all([loadDonations(), loadStats()]);
  } catch (error) {
    showToast(localizedError(error.message), "error");
    loadDonations();
  }
});
$("#listing-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formElement = event.currentTarget;
  const form = new FormData(formElement);
  const body = Object.fromEntries(form.entries());
  body.quantity = Number(body.quantity);
  body.prepared_at = new Date(body.prepared_at).toISOString();
  body.pickup_by = new Date(body.pickup_by).toISOString();
  try {
    await api("/api/donations", { method: "POST", body: JSON.stringify(body) });
    $("#listing-modal").close();
    formElement.reset();
    showToast(t("listingLive"));
    await Promise.all([loadDonations(), loadStats()]);
  } catch (error) {
    showToast(localizedError(error.message), "error");
  }
});
$$(".filter-pill").forEach((button) => button.addEventListener("click", () => {
  $$(".filter-pill").forEach((pill) => pill.classList.toggle("active", pill === button));
  activeStatus = button.dataset.status;
  loadDonations();
}));
let searchTimer;
$("#search-input").addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadDonations, 180);
});
$("#menu-toggle").addEventListener("click", (event) => {
  const open = $("#menu-toggle").getAttribute("aria-expanded") !== "true";
  $("#menu-toggle").setAttribute("aria-expanded", String(open));
  $("#menu-toggle").setAttribute("aria-label", t(open ? "closeMenu" : "openMenu"));
  $(".nav-links").classList.toggle("open", open);
});
$$(".nav-links a").forEach((link) => link.addEventListener("click", () => {
  $(".nav-links").classList.remove("open");
  $("#menu-toggle").setAttribute("aria-expanded", "false");
  $("#menu-toggle").setAttribute("aria-label", t("openMenu"));
}));
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#search-input").focus();
    $("#search-input").scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

translate(currentLanguage);
setAuthMode("login");
api("/api/me")
  .then((result) => {
    csrfToken = result.csrf_token;
    csrfMeta.content = csrfToken;
    setUser(result.user);
  })
  .catch(() => showToast(t("sessionRestoreFailed"), "error"));
loadDonations();
loadStats();
