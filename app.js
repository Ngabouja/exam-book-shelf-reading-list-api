const amout = document.querySelector("#books-amount");
const gallery = document.querySelector("#book-gallery");
const form = document.querySelector("form");

// function createCard(name, author, genre, cover, favorite, progress) {
// 	const $div = document.createElement("div");
// 	$div.classList.add("book-card");

// 	const $img = document.createElement("img");
// 	$img.src = cover;

// 	const $div1 = document.createElement("div");
// 	$div1.classList.add("book-card-content");

// 	const $h3 = document.createElement("h3");
// 	$h3.textContent = name;

// 	const $h5 = document.createElement("h5");
// 	$h5.textContent = author;

// 	const $div2 = document.createElement("div");
// 	$div2.classList.add("book-card-chip");

// 	const $h6 = document.createElement("h6");
// 	$h6.textContent = genre;

// 	const $label = document.createElement("label");

// 	const $div3 = document.createElement("div");
// 	$div3.classList.add("progres");

// 	const $p1 = document.createElementr("p");
// 	const $p2 = document.createElementr("p");

// 	const $input = document.createElement("input");
// 	$input.setAttribute("type", "range");
// 	input.setAttribute("value", progress);

// 	$div.appendChild($img);
// 	$div.appendChild($div1);
// 	$div1.appendChild($h3);
// 	$div1.appendChild($h5);
// 	$div1.appendChild($div2);
// 	$div2.appendChild($h6);
// 	$div1.appendChild($label);
// 	$label.appendChild($div3);
// 	$div3.appendChild($p1);
// 	$div3.appendChild($p2);
// 	$label.appendChild($input);

// 	return $div;
// }

document.addEventListener("DOMContentLoaded", async () => {
	const reponse = await fetch(
		"http://10.69.4.8:3000/v1/books?apiKey=123&page=1",
	);
	const data = await reponse.json();

	const numbre = data.length;
	amout.textContent = numbre + " books";
	console.log(data);

	gallery.innerHTML = "";

	for (let i = 0; i < data.length; i++) {
		const book = data[i];

		// const card = createCard(book.name);

		// gallery.appendChild(card);

		const $div = document.createElement("div");
		$div.classList.add("book-card");

		const $img = document.createElement("img");
		$img.classList.add("height");
		$img.src = book.cover;

		const $div1 = document.createElement("div");
		$div1.classList.add("book-card-content");

		const $h3 = document.createElement("h3");
		$h3.textContent = book.name;

		const $h5 = document.createElement("h5");
		$h5.textContent = book.author;

		const $div2 = document.createElement("div");
		$div2.classList.add("genre");

		const $imgfavorite = document.createElement("img");
		if (book.favorite == 1) {
			console.log("SLM");
		}
		console.log(book.favorite);

		const $div3 = document.createElement("div");
		$div3.classList.add("book-card-chip");

		const $h6 = document.createElement("h6");
		$h6.textContent = book.genre;

		const $label = document.createElement("label");

		const $div4 = document.createElement("div");
		$div4.classList.add("progres");

		const $p1 = document.createElement("p");
		if (book.progress < 0) {
			$p1.textContent = "Progress";
		} else {
			$p1.textContent = "Not started";
		}

		const $p2 = document.createElement("p");

		$p2.textContent = book.progress * 100 + "%";

		const $input = document.createElement("input");
		$input.setAttribute("type", "range");
		$input.setAttribute("value", book.progress * 100);

		$div.appendChild($img);
		$div.appendChild($div1);
		$div1.appendChild($h3);
		$div1.appendChild($h5);
		$div1.appendChild($div2);
		$div2.appendChild($div3);
		$div3.appendChild($h6);
		$div1.appendChild($label);
		$label.appendChild($div4);
		$div4.appendChild($p1);
		$div4.appendChild($p2);
		$label.appendChild($input);

		gallery.appendChild($div);
	}
});

form.addEventListener("submit", async (e) => {
	e.preventDefault();
	const reponse = await fetch(
		"http://10.69.4.8:3000/v1/books?apiKey=123&page=2",
	);
	const data = await reponse.json();

	const numbre = data.length;
	amout.textContent = numbre + " books";
	console.log(data);

	for (let i = 0; i < data.length; i++) {
		const book = data[i];

		// const card = createCard(book.name);

		// gallery.appendChild(card);

		const $div = document.createElement("div");
		$div.classList.add("book-card");

		const $img = document.createElement("img");
		$img.classList.add("height");
		$img.src = book.cover;

		const $div1 = document.createElement("div");
		$div1.classList.add("book-card-content");

		const $h3 = document.createElement("h3");
		$h3.textContent = book.name;

		const $h5 = document.createElement("h5");
		$h5.textContent = book.author;

		const $div2 = document.createElement("div");
		$div2.classList.add("genre");

		const $imgfavorite = document.createElement("img");
		if (book.favorite == 1) {
			console.log("SLM");
		}
		console.log(book.favorite);

		const $div3 = document.createElement("div");
		$div3.classList.add("book-card-chip");

		const $h6 = document.createElement("h6");
		$h6.textContent = book.genre;

		const $label = document.createElement("label");

		const $div4 = document.createElement("div");
		$div4.classList.add("progres");

		const $p1 = document.createElement("p");
		if (book.progress * 100 < 0) {
			$p1.textContent = "Progress";
		} else {
			$p1.textContent = "Not started";
		}

		const $p2 = document.createElement("p");

		$p2.textContent = book.progress * 100 + "%";

		const $input = document.createElement("input");
		$input.setAttribute("type", "range");
		$input.setAttribute("value", book.progress * 100);

		$div.appendChild($img);
		$div.appendChild($div1);
		$div1.appendChild($h3);
		$div1.appendChild($h5);
		$div1.appendChild($div2);
		$div2.appendChild($div3);
		$div3.appendChild($h6);
		$div1.appendChild($label);
		$label.appendChild($div4);
		$div4.appendChild($p1);
		$div4.appendChild($p2);
		$label.appendChild($input);

		gallery.appendChild($div);
	}
});
