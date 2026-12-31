let timerInterval;
let inviteUrl = "";

window.addEventListener("DOMContentLoaded", function () {
  const hash = window.location.hash.substring(1);
  if (hash) {
    try {
      const data = JSON.parse(decodeURIComponent(atob(hash)));
      renderInvite(data, true);
    } catch (e) {}
  }

  document.getElementById("createInviteBtn").addEventListener("click", function () {
    const bride = document.getElementById("brideName").value.trim();
    const groom = document.getElementById("groomName").value.trim();
    if (!bride || !groom) {
      alert("Please enter both Bride and Groom names!");
      return;
    }

    const data = {
      bride: bride,
      groom: groom,
      eventType: document.getElementById("eventType").value,
      date: document.getElementById("weddingDate").value,
      venue: document.getElementById("venueName").value || "Grand Banquet Hall",
      map: document.getElementById("mapLink").value.trim(),
      msg: document.getElementById("inviteMsg").value,
      phone: document.getElementById("rsvpPhone").value.trim()
    };

    const encoded = btoa(encodeURIComponent(JSON.stringify(data)));
    inviteUrl = window.location.href.split("#")[0] + "#" + encoded;
    document.getElementById("inviteLinkBox").value = inviteUrl;
    renderInvite(data, false);
  });

  document.getElementById("copyInviteBtn").addEventListener("click", function () {
    navigator.clipboard.writeText(inviteUrl);
    alert("✅ Wedding Invitation link copied!");
  });

  document.getElementById("shareInviteBtn").addEventListener("click", async function () {
    if (navigator.share) {
      await navigator.share({ title: "Wedding Invitation 💍", url: inviteUrl });
    } else {
      navigator.clipboard.writeText(inviteUrl);
      alert("✅ Link copied!");
    }
  });

  document.getElementById("newInviteBtn").addEventListener("click", function () {
    window.location.href = window.location.href.split("#")[0];
  });
});

function renderInvite(data, isGuest) {
  document.getElementById("creator-screen").classList.add("hidden");
  document.getElementById("invite-screen").classList.remove("hidden");
  if (isGuest) document.getElementById("share-controls").classList.add("hidden");

  document.getElementById("dispEvent").innerText = data.eventType.toUpperCase();
  document.getElementById("dispBride").innerText = data.bride;
  document.getElementById("dispGroom").innerText = data.groom;
  document.getElementById("dispMsg").innerText = data.msg;
  document.getElementById("dispVenue").innerText = data.venue;

  if (data.map) {
    const mapBtn = document.getElementById("dispMapBtn");
    mapBtn.href = data.map;
    mapBtn.classList.remove("hidden");
  }

  const rsvpBtn = document.getElementById("dispRsvpBtn");
  const rsvpText = "Assalam-o-Alaikum! Confirming my attendance for " + data.bride + " & " + data.groom + "'s wedding.";
  rsvpBtn.href = data.phone
    ? "https://wa.me" + data.phone + "?text=" + encodeURIComponent(rsvpText)
    : "https://wa.me" + encodeURIComponent(rsvpText);

  if (data.date) {
    const target = new Date(data.date).getTime();
    document.getElementById("dispDateText").innerText = new Date(data.date).toLocaleString();
    clearInterval(timerInterval);
    timerInterval = setInterval(function () {
      const diff = target - Date.now();
      if (diff <= 0) { clearInterval(timerInterval); return; }
      document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
      document.getElementById("hours").innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
      document.getElementById("mins").innerText = Math.floor((diff / 1000 / 60) % 60);
      document.getElementById("secs").innerText = Math.floor((diff / 1000) % 60);
    }, 1000);
  }
}
