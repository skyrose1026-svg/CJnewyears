const countdown = document.querySelector("[data-countdown]");

if (countdown) {
  const daysElement = countdown.querySelector("[data-countdown-days]");
  const hoursElement = countdown.querySelector("[data-countdown-hours]");
  const minutesElement = countdown.querySelector("[data-countdown-minutes]");
  const secondsElement = countdown.querySelector("[data-countdown-seconds]");
  const messageElement = countdown.querySelector("[data-countdown-message]");
  const targetTime = Date.parse("2027-01-01T00:00:00-08:00");
  let countdownInterval;

  const updateCountdown = () => {
    const millisecondsRemaining = Math.max(0, targetTime - Date.now());
    const totalSeconds = Math.floor(millisecondsRemaining / 1000);

    daysElement.textContent = String(Math.floor(totalSeconds / 86_400));
    hoursElement.textContent = String(
      Math.floor((totalSeconds % 86_400) / 3_600)
    ).padStart(2, "0");
    minutesElement.textContent = String(
      Math.floor((totalSeconds % 3_600) / 60)
    ).padStart(2, "0");
    secondsElement.textContent = String(totalSeconds % 60).padStart(2, "0");

    if (millisecondsRemaining === 0) {
      messageElement.textContent = "Happy New Year! Welcome to 2027.";
      if (countdownInterval !== undefined) {
        window.clearInterval(countdownInterval);
      }
    }
  };

  updateCountdown();

  if (Date.now() < targetTime) {
    countdownInterval = window.setInterval(updateCountdown, 1000);
  }
}

const eventData = window.CJ_EVENT_DATA;
const timeline = document.querySelector("[data-event-timeline]");
const wristbandInfo = document.querySelector("[data-wristband-info]");

if (wristbandInfo) {
  if (!eventData?.wristbandInfo) {
    throw new Error("Wristband information did not load.");
  }

  const heading = document.createElement("h3");
  heading.className = "wristband-info__title";
  heading.id = "wristband-info-title";
  heading.textContent = eventData.wristbandInfo.title;

  const details = document.createElement("ul");
  details.className = "wristband-info__list";

  eventData.wristbandInfo.details.forEach((detail) => {
    const item = document.createElement("li");
    item.className = "wristband-info__item";
    item.textContent = detail;
    details.append(item);
  });

  wristbandInfo.append(heading, details);
}

if (timeline) {
  if (!eventData) {
    throw new Error("Event location data did not load.");
  }

  eventData.locations.forEach((location) => {
    const item = document.createElement("li");
    item.className = "timeline__item";

    const title = document.createElement("h4");
    title.className = "timeline__location-title";
    title.textContent = location.name;

    const address = document.createElement("address");
    address.className = "timeline__address";
    address.append(
      document.createTextNode(location.streetAddress),
      document.createElement("br"),
      document.createTextNode(location.locality)
    );

    const schedule = document.createElement("p");
    schedule.className = "timeline__time";
    schedule.textContent = location.schedule;

    const ageLabel = document.createElement("p");
    ageLabel.className = "location-age-label";
    ageLabel.textContent = location.ageLabel;

    const summary = document.createElement("p");
    summary.className = "location-summary";
    summary.textContent = location.summary;

    item.append(title, address, schedule, ageLabel, summary);

    if (location.byob) {
      const byob = document.createElement("p");
      byob.className = "location-byob";
      byob.textContent = location.byob;
      item.append(byob);
    }

    if (location.countdown) {
      const countdown = document.createElement("p");
      countdown.className = "location-countdown";
      countdown.textContent = location.countdown;
      item.append(countdown);
    }

    const performers = document.createElement("ul");
    performers.className = "performer-grid";

    location.performers.forEach((performer) => {
      const performerCard = document.createElement("li");
      performerCard.className = "performer-card";

      const performerName = document.createElement("h5");
      performerName.className = "performer-card__name";
      performerName.textContent = performer.name;

      const genre = document.createElement("p");
      genre.className = "performer-card__genre";
      genre.textContent = performer.genre;

      const description = document.createElement("p");
      description.className = "performer-card__description";
      description.textContent = performer.description;

      performerCard.append(performerName, genre, description);
      performers.append(performerCard);
    });

    item.append(performers);

    if (location.morePerformers) {
      const morePerformers = document.createElement("p");
      morePerformers.className = "location-more-performers";
      morePerformers.textContent = location.morePerformers;
      item.append(morePerformers);
    }

    timeline.append(item);
  });

  document.querySelector("[data-schedule-note]").textContent =
    eventData.scheduleNote;
}

const foodVendorGrid = document.querySelector("[data-food-vendors]");

if (foodVendorGrid) {
  if (!eventData?.foodAndVendors) {
    throw new Error("Food and vendor information did not load.");
  }

  eventData.foodAndVendors.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "food-vendor-card";

    const title = document.createElement("h3");
    title.className = "food-vendor-card__title";
    title.textContent = entry.title;

    const description = document.createElement("p");
    description.className = "food-vendor-card__description";
    description.textContent = entry.description;

    card.append(title, description);

    if (entry.contactEmail) {
      const contact = document.createElement("p");
      contact.className = "food-vendor-card__contact";

      const emailLink = document.createElement("a");
      emailLink.href = `mailto:${entry.contactEmail}`;
      emailLink.textContent = entry.contactEmail;

      contact.append(document.createTextNode("Contact: "), emailLink);
      card.append(contact);
    }

    foodVendorGrid.append(card);
  });
}

const sponsorGrid = document.querySelector("[data-sponsor-acknowledgments]");

if (sponsorGrid) {
  if (!eventData?.sponsorAcknowledgments) {
    throw new Error("Sponsor acknowledgment data did not load.");
  }

  document.querySelector("[data-sponsor-message]").textContent =
    eventData.sponsorAcknowledgments.message;

  eventData.sponsorAcknowledgments.entries.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "sponsor-card";

    const title = document.createElement("h3");
    title.className = "sponsor-card__title";
    title.textContent = entry.title;

    const description = document.createElement("p");
    description.className = "sponsor-card__description";
    description.textContent = entry.description;

    const link = document.createElement("a");
    link.className = "sponsor-card__link";
    link.href = entry.url;
    link.textContent = entry.linkLabel;

    card.append(title, description, link);
    sponsorGrid.append(card);
  });
}
