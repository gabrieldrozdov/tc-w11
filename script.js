// an array with cat names
let cats = [
	"tabby",
	"lulu",
	"kitty",
	"minnow"
]

// the first index (see the console by using the inspect panel: COMMAND+OPTION+I in chrome)
console.log( cats[0] );

// the last index
console.log( cats[cats.length-1] );

// keeping track of the index
let catIndex = 0;

function nextCat() {
	catIndex++; // same thing as catIndex = catIndex + 1;

	if (catIndex >= cats.length) {
		catIndex = 0;
	}

	output.textContent = cats[catIndex];

	// check the index for bugtesting purposes
	console.log(catIndex);
}

function prevCat() {
	catIndex--; // same thing as catIndex = catIndex - 1;

	// TODO: uncomment the three lines below and finish this! when the catIndex is 0 and prevCat is pressed, then the next cat should be minnow. this should work no matter how long the array is.

	// if () {
	//
	// }

	output.textContent = cats[catIndex];
	
	// check the index for bugtesting purposes
	console.log(catIndex);
}