/*
  The reveal. Nothing in this file or in the reveal/images folder is loaded
  until the reveal time in config.js has passed.

  To keep the surprise airtight, do not upload this whole "reveal" folder to GitHub
  until the morning of 30 December. The invitation page works without it.
*/
window.REVEAL = {
  groom: {
    name: "Bhaswanth",
    photo: "reveal/images/groom.jpg",
    position: "50% 30%",
    alt: "Bhaswanth, the groom, in a grey jacket and jeans, standing by a railing"
  },
  bride: {
    name: "Deepthi",
    photo: "reveal/images/bride.jpg",
    position: "50% 30%",
    alt: "Deepthi, the bride, smiling in a black dress in front of a lit Christmas tree"
  },

  // Photos in the swipe strip.
  gallery: [
    { src: "reveal/images/couple-1.jpg", alt: "Bhaswanth and Deepthi standing together at night with the CN Tower behind them", caption: "Together" },
    { src: "reveal/images/couple-2.jpg", alt: "Bhaswanth and Deepthi smiling in a selfie on a boat", caption: "Smiles for miles" },
    { src: "reveal/images/bride-2.jpg", alt: "Deepthi in a black coat and cap, leaning on a steel arch in a park", caption: "Deepthi" },
    { src: "reveal/images/couple-3.jpg", alt: "Bhaswanth in a selfie while Deepthi points at her ice cream cone", caption: "Ice cream, always" }
  ],

  // The invitation card that carries the date.
  card: {
    src: "reveal/images/card.jpg",
    alt: "Invitation card. Lagna Patrika. Bhaswanth weds Deepthi on Thursday, 11 February 2027. Muhurtham early morning on 12 February."
  },

  wedding: {
    dateLabel: "Thursday, 11 February 2027",
    muhurtham: "Muhurtham early morning, 12 February",
    startDate: "2027-02-11",   // first day, for the calendar entry
    endDate: "2027-02-12"      // last day, for the calendar entry
  }
};
