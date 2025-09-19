'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
  type: 'premium',
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  type: 'standard',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  type: 'premium',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  type: 'basic',
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

const displayMovements = function (movements, sort = false) {
  containerMovements.innerHTML = '';

  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements;

  movs.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';
    const html = `
     <div class="movements__row">
          <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
     
          <div class="movements__value">${mov}€</div>
        </div>`;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calcDisplayBalance = function (accs) {
  accs.balance = accs.movements.reduce((acc, mov) => acc + mov, 0);

  labelBalance.textContent = `${accs.balance} EUR`;
};

const calcDisplaySummary = function (acc) {
  const income = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${income}$`;

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${Math.abs(out)}$`;

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .filter((int, i, arr) => int >= 1)
    .reduce((acc, int) => acc + int, 0);

  labelSumInterest.textContent = `${interest}$`;
};

const createUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
createUsernames(accounts);
console.log(accounts);

const updateUI = function (accs) {
  //display movements
  displayMovements(accs.movements);
  //display balance
  calcDisplayBalance(accs);
  //display summary
  calcDisplaySummary(accs);
};
//Event Handlers
let currentAccount;
btnLogin.addEventListener('click', function (e) {
  //Prevent form from submitting
  e.preventDefault();

  currentAccount = accounts.find(
    accs => accs.username === inputLoginUsername.value
  );

  console.log(currentAccount);

  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    //display UI and message
    labelWelcome.textContent = `Welcome back ${
      currentAccount.owner.split(' ')[0]
    }`;
  }
  containerApp.style.opacity = 100;
  //Clear input field
  inputLoginUsername.value = inputLoginPin.value = '';
  inputLoginPin.blur();
  //UPDATE UI
  updateUI(currentAccount);
});

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value
  );

  inputLoanAmount.value = inputTransferTo.value = '';
  if (
    amount > 0 &&
    receiverAcc &&
    amount <= currentAccount.balance &&
    receiverAcc?.username !== currentAccount.username
  ) {
    // doing the transfer
    currentAccount.movements.pust(-amount);
    receiverAcc.movements.push(amount);

    //UPDATE UI
    updateUI(currentAccount);
  }
});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputLoanAmount.value);
  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    //add movment
    currentAccount.movements.push(amount);
    inputLoanAmount.value = '';
  }

  updateUI(currentAccount);
});

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  if (
    inputCloseUsername.value === currentAccount.username &&
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      accs => accs.username === currentAccount.username
    );
    //Delete account
    accounts.splice(index, 1);
    //Hide UI
    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = inputClosePin.value = '';
});
let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount.movements, !sorted);
  sorted = !sorted;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
//calcDisplaySummary(movements);
/////////////////////////////////////////////////
/*
let arr = ['a', 'b', 'c', 'd', 'e'];

// //Slice
// console.log(arr.slice(2));
// console.log(arr.slice(2, 4));
// console.log(arr.slice(-2));
// console.log(arr.slice(-1));
// console.log(arr.slice(1, -2));
// console.log(arr.slice());
console.log([...arr]);

//SPLICE ( iske andr startind index or deletcount likhna hota h mtlb kitne htane h) (mutate the orignal array)
//arr.splice(2);
//arr.splice(-2);
//arr.splice(2, 2);
console.log(arr);

//Reverse (Mutates the orignal array)
const arr2 = ['j', 'i', 'h', 'g', 'f'];
console.log(arr2.reverse());
console.log(arr2);

//Concat
const letters = arr.concat(arr2);
console.log(letters);
console.log([...arr, ...arr2]);

//JOIN
console.log(letters.join('-'));


//at method
const arr = [23, 11, 64];
console.log(arr[0]);
console.log(arr.at(0));

//getting the last element

console.log(arr[arr.length - 1]);
console.log(arr.slice(-1)[0]);
console.log(arr.at(-1));

console.log('jonas'.at(0));
console.log('jonas'.at(-1));

*/

//const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
/*
for (const [i, movement] of movements.entries()) {
  if (movement > 0) {
    console.log(`Movement ${i + 1}: You deposited ${movement}`);
  } else {
    console.log(`Movement ${i + 1}:You withdrew ${Math.abs(movement)} `);
  }
}

console.log('-----ForEach-----');

movements.forEach(function (movement, i, arr) {
  if (movement > 0) {
    console.log(`Movement ${i + 1}: You deposited ${movement}`);
  } else {
    console.log(`Movement ${i + 1}:You withdrew ${Math.abs(movement)} `);
  }
});


//Map
const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

currencies.forEach(function (value, key, map) {
  console.log(`${key}: ${value}`);
});

const currenciesUnique = new Set(['USD', 'GBP', 'EUR', 'USD', 'EUR']);
console.log(currenciesUnique);

currenciesUnique.forEach(function (value, __, map) {
  console.log(`${value}: ${value}`);
});



/////////////////////////////////////
// CHALLENGE 1

const checkDogs = function (dogsJulia, dogsKate) {
  const dogs = dogsJulia.slice(1, -2);
  const correctedArr = [...dogs, ...dogsKate];

  correctedArr.forEach(function (current, i) {
    current >= 3
      ? console.log(
          `Dog number ${i + 1} is an adult, and is ${current} years old`
        )
      : console.log(`Dog number ${i + 1} is still s puppy`);
  });
};

checkDogs([3, 5, 2, 12, 7], [4, 1, 15, 8, 3]);
checkDogs([9, 16, 6, 8, 3], [10, 5, 6, 1, 4]);



///////////////
//MAP MEthod

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const eurToUsd = 1.1;
// const movementsUsd = movements.map(function (mov) {
//   return mov * eurToUsd;
// });

const movementsUsd = movements.map(mov => {
  return mov * eurToUsd;
});

console.log(movementsUsd);

const movementsUsdFor = [];
for (const mov of movements) movementsUsdFor.push(mov * eurToUsd);
console.log(movementsUsdFor);

const movementsDescription = movements.map(
  (mov, i) =>
    `Movement ${i + 1}:You ${mov > 0 ? 'deposited' : 'withdrew'} ${Math.abs(
      mov
    )}`
);

console.log(movementsDescription);


////////////////////////////////
//FILTER MEthod

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const deposits = movements.filter(function (mov) {
  return mov > 0;
});
console.log(deposits);

const depositsFor = [];
for (const mov of movements) {
  mov > 0 ? `${depositsFor.push(mov)}` : '';
}
console.log(depositsFor);

const withdrawals = movements.filter(function (mov) {
  return mov < 0;
});
console.log(withdrawals);



/////////////////////////////////
//Reduce Method
const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const balance = movements.reduce(function (acc, cur, i, arr) {
  return acc + cur;
}, 0);
console.log(balance);

let balance2 = 0;
for (const cur of movements) {
  balance2 += cur;
}
console.log(balance2);

//Maximum value
const max = movements.reduce(
  (acc, mov) => (acc > mov ? acc : mov),
  movements[0]
);
console.log(max);
*/
/*
//////////////////////////////////
// CHALLENGE 2
const ages = [5, 2, 4, 1, 15, 8, 3];
const calcAverageHumanAge = function (age) {
  const humanAge = age.map(function (value, i, arr) {
    return value <= 2 ? 2 * value : 16 + value * 4;
  });
  //return humanAge;
  const adultDogs = humanAge.filter(function (value, i) {
    return value > 18;
  });
  const avgHumanaAge = humanAge.reduce(function (acc, value, i, arr) {
    const sum = acc + value / arr.length;
    return sum;
  }, 0);
  return avgHumanaAge;
};
calcAverageHumanAge(ages);
console.log(calcAverageHumanAge(ages));

*/
/*
///////////////////////////////////////
const eurToUsd = 1.1;

//Pipeline
const totalDepositsUSD = movements
  .filter(mov => mov > 0)
  .map(mov => mov * eurToUsd)
  .reduce((acc, mov) => acc + mov, 0);
console.log(totalDepositsUSD);

*/
/*
/////////////////////////////
// CHALLENGE #3
//const ages = [5, 2, 4, 1, 15, 8, 3];
const modifiedCalcAverageHumanAge = ages =>
  ages
    .map(value => (value <= 2 ? 2 * value : 16 + value * 4))
    .filter(value => value >= 18)
    .reduce((acc, value, i, arr) => acc + value / arr.length, 0);
const ageavg = modifiedCalcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
console.log(ageavg);

*/
/*

const firstWithdrawal = movements.find(mov => mov < 0);
console.log(firstWithdrawal);
console.log(accounts);
const account = accounts.find(acc => acc.owner === 'Jessica Davis');
console.log(account);

*/

// The New  findLast and findLastIndex Method

console.log(movements);
// const LastWithdrawl = movements.findLast(mov => mov < 0);
// console.log(LastWithdrawl);
// const LastIndex = movements.findLastIndex(mov => mov > 1000);

// console.log(`your latest large movement was ${LastIndex + 1}`);

/*
//EQUALITY
console.log(movements.includes(-130));

// SOME CONDITION
console.log(movements.some(mov => mov > 1500));

//EvERY
console.log(movements.every(mov => mov > 0));

// Separate callback function
const deposit = mov => mov > 0;
console.log(movements.every(deposit));


const arr = [[1, 2, 3], [4, 5, 6], 7, 8];
console.log(arr.flat());

const arrDeep = [[[1, 2, 3]], [4, 5, 6], 7, 8];
console.log(arrDeep.flat(2));
//flat
const accountMovements = accounts.map(acc => acc.movements);

console.log(accountMovements.flat().reduce((acc, value) => acc + value, 0));

accountMovements;
*/

// const breeds = [
//   {
//     breed: 'German Shepherd',
//     averageWeight: 32,
//     activities: ['fetch', 'swimming'],
//   },
//   {
//     breed: 'Dalmatian',
//     averageWeight: 24,
//     activities: ['running', 'fetch', 'agility'],
//   },
//   {
//     breed: 'Labrador',
//     averageWeight: 28,
//     activities: ['swimming', 'fetch'],
//   },
//   {
//     breed: 'Beagle',
//     averageWeight: 12,
//     activities: ['digging', 'fetch'],
//   },
//   {
//     breed: 'Husky',
//     averageWeight: 26,
//     activities: ['running', 'agility', 'swimming'],
//   },
//   {
//     breed: 'Bulldog',
//     averageWeight: 36,
//     activities: ['sleeping'],
//   },
//   {
//     breed: 'Poodle',
//     averageWeight: 18,
//     activities: ['agility', 'fetch'],
//   },
// ];

// //1
// const huskyWeight = breeds.find(breed => breed.breed === 'Husky').averageWeight;

// console.log(huskyWeight);

// //2
// const dogBothActivities = breeds.find(
//   cur => cur.activities.includes('running') && cur.activities.includes('fetch')
// ).breed;
// console.log(dogBothActivities);

// //3
// const allActivities = breeds.flatMap(cur => cur.activities);
// console.log(allActivities);

// //4
// const uniqueActivities = new Set(allActivities);
// console.log(uniqueActivities);

// //5
// const swimmingAdjacent = breeds.find(cur => cur.activities === 'swimming');
// console.log(swimmingAdjacent);
// //6

// console.log(breeds.every(cur => cur.averageWeight <= 10));

// //7
// const active = breeds.some(cur => cur.activities.length >= 3);
// console.log(active);

//8
// const heaviestBreed = breeds
//   .filter(cur => cur.activities.includes('fetch').map(cur => cur.averageWeight))
//   .find(cur => Math.max(cur.averageWeight));
// // .reduce(cur => cur.averageWeight);
// console.log(heaviestBreed);
/*
//Sorting
//Strongs
const owners = ['jonas', 'zach', 'adam', 'martha'];
console.log(owners.sort());

//Numbers
console.log(movements);

// return > 0 A,B (keep order)
// return < 0 B,A (switch order)
// movements.sort((a, b) => {
//   if (a > b) return 1;
//   if (b > a) return -1;
// });
movements.sort((a, b) => a - b);
console.log(movements);




// Array Grouping
console.log(movements);
const groupedMovements = Object.groupBy(movements, movement =>
  movement > 0 ? 'deposits' : 'withdrawl'
);
console.log(groupedMovements);

const groupByActivity = Object.groupBy(accounts, account => {
  const movementCount = account.movements.length;
  if (movementCount >= 8) return 'very active';
  if (movementCount >= 4) return 'active';
  if (movementCount >= 1) return 'moderate';
  return 'inactive';
});
console.log(groupByActivity);

const groupedAccounts = Object.groupBy(accounts, account => account.type);
console.log(groupedAccounts);




console.log([1, 2, 3, 4, 5, 6, 7]);
console.log(new Array(1, 2, 3, 4, 5, 6, 7));
// Empty array and fill method
const x = new Array(7);
console.log(x);

console.log(x.map(() => 5));

x.fill(21, 3, 7);
x.fill(17, 0, 3);
console.log(x);

// Array from
const y = Array.from({ length: 7 }, () => 1);
console.log(y);

const z = Array.from({ length: 7 }, (cur, i) => i + 1);
console.log(z);

const diceRoll = Array.from({ length: 100 }, cur =>
  Math.trunc(Math.random() * 6)
);
console.log(diceRoll);

labelBalance.addEventListener('click', function () {
  const movementsUI = Array.from(
    document.querySelectorAll('.movements__value'),
    el => Number(el.textContent.replace('€', ''))
  );
  console.log(movementsUI);
});

/////////////////////////////////////////
// Non destructive alternatives : toReversed, Tosorted
console.log(movements);
const reverseMov = movements.toReversed();
console.log(reverseMov);

// tosorted(sort) , tospliced(splice)
//movements[1] = 2000;
const newMovements = movements.with(1, 2000);
console.log(newMovements);



// Array Methods Practice
//1
const bankDepositSum = accounts
  .flatMap(acc => acc.movements)

  .filter(mov => mov > 0)
  .reduce((sum, cur) => sum + cur, 0);

console.log(bankDepositSum);

//2 type 1
// const numDeposits1000 = accounts
//   .flatMap(acc => acc.movements)

//   .filter(mov => mov > 1000).length;

//2nd way
const numDeposits1000 = accounts
  .flatMap(acc => acc.movements)
  .reduce((count, cur, i, arr) => (cur >= 1000 ? count + 1 : count), 0);
console.log(numDeposits1000);
// Prefixed++ operator
let a = 10;
console.log(++a);
console.log(a);

//3
const sums = accounts
  .flatMap(accs => accs.movements)
  .reduce(
    (sums, cur) => {
      // cur > 0 ? (sums.deposits += cur) : (sums.withdrawals += cur);
      sums[cur > 0 ? 'deposits' : 'withdrawals'] += cur;
      return sums;
    },
    { deposits: 0, withdrawals: 0 }
  );
console.log(sums);

//4
//this is a nice title --> This Is a Nice Title
const convertTitleCase = function (title) {
  const capitzalize = str => str[0].toUpperCase() + str.slice(1);
  const exceptions = ['a', 'an', 'and', 'the', 'but', 'or', 'on', 'in', 'with'];
  const titleCase = title
    .toLowerCase()
    .split(' ')
    .map(word =>
      exceptions.includes(word) ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join(' ');
  return capitzalize(titleCase);
};
console.log(convertTitleCase('this is a nice title'));
console.log(convertTitleCase('this is a LONG title but n ot too long'));
console.log(convertTitleCase('and here is another title with an Example'));

*/

//Challenge 5
const dogs = [
  { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, owners: ['Matilda'] },
  { weight: 13, curFood: 275, owners: ['Sarah', 'John', 'Leo'] },
  { weight: 18, curFood: 244, owners: ['Joe'] },
  { weight: 32, curFood: 340, owners: ['Michael'] },
];

//1
dogs.forEach(dog => (dog.recFood = Math.floor(dog.weight ** 0.75 * 28)));

console.log(dogs);

//2
const dogSarah = dogs.find(dog => dog.owners.includes('Sarah'));

dogSarah.curFood > dogSarah.recFood
  ? console.log('eating too much')
  : console.log('eating too low');
console.log(dogSarah);

//3
const ownersEatTooMuch = dogs
  .filter(dog => dog.curFood > dog.recFood)
  .flatMap(dog => dog.owners);

const ownersEatTooLittle = dogs
  .filter(dog => dog.curFood < dog.recFood)
  .flatMap(dog => dog.owners);
console.log(ownersEatTooLittle);

//4
console.log(
  `"${ownersEatTooMuch.join(
    ','
  )}'s dogs eats too much! and ${ownersEatTooLittle.join(
    ','
  )}'s dogs eat too little!`
);

//5
console.log(dogs.some(dog => dog.curFood === dog.recFood));
//6

const checkEatingOkay = current =>
  current.curFood > current.recFood * 0.9 &&
  current.curFood < current.recFood * 1.1;

console.log(dogs.some(checkEatingOkay));

//7
const y = dogs.filter(checkEatingOkay);
console.log(y);

//8
const dogsGroupedPortion = Object.groupBy(dogs, dog => {
  if (dog.curFood > dog.recFood) {
    return 'too much';
  } else if (dog.curFood < dog.recFood) {
    return 'too Low';
  } else if (dog.curFood === dog.recFood) {
    return 'exact';
  }
});

// console.log(dogs);
console.log(dogsGroupedPortion);

//9
const dogsGroupedByOwner = Object.groupBy(
  dogs,
  dog => `${dog.owners.length}--owners`
);
console.log(dogsGroupedByOwner);
