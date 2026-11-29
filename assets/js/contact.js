(function () {
	var form = document.getElementById("contact-form");
	if (!form) {
		return;
	}

	form.addEventListener("submit", function (event) {
		event.preventDefault();
		event.stopPropagation();

		var name = "";
		var subject = "";
		var message = "";
		var nameField = document.getElementById("contact-name");
		var subjectField = document.getElementById("contact-subject");
		var messageField = document.getElementById("contact-message");

		if (nameField) {
			name = (nameField.value || "").trim();
		}
		if (subjectField) {
			subject = (subjectField.value || "").trim();
		}
		if (messageField) {
			message = (messageField.value || "").trim();
		}

		var bodyParts = [];
		if (name) {
			bodyParts.push("From: " + name);
		}
		if (message) {
			bodyParts.push(message);
		}

		var url = "mailto:diwikstrom@gmail.com";
		var params = [];
		if (subject) {
			params.push("subject=" + encodeURIComponent(subject));
		}
		if (bodyParts.length) {
			params.push("body=" + encodeURIComponent(bodyParts.join("\n\n")));
		}
		if (params.length) {
			url += "?" + params.join("&");
		}

		window.location.href = url;
	});
})();
