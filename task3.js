const createUser = (name, age) => ({ name, age });

console.log(createUser("Sara", 20));
console.log(createUser("Omar", 30));

function scopeTest() {
  var x = 1;

  if (true) {
    let y = 2;
    const z = 3;
    var v = 4;
  }

  console.log(x);
  console.log(v);
  console.log(y);
  console.log(z);
}

// scopeTest();

console.log(a);
var a = 10;

try {
  console.log(b);
  let b = 20;
} catch (e) {
  console.log("Error for b:", e.name);
}

function greet(name, callback) {
  console.log(`Hello ${name}`);
  callback(null, "done");
}

greet("Amira", (err, result) => {
  if (err) console.error(err);
  else console.log("Callback result:", result);
});

function makeCounter() {
  let count = 0;

  return {
    increment() {
      count++;
    },
    get() {
      return count;
    }
  };
}

const c = makeCounter();
c.increment();
c.increment();
console.log(c.get());

function step1(cb) {
  setTimeout(() => cb(null, "step1 done"), 500);
}

function step2(prev, cb) {
  setTimeout(() => cb(null, prev + " -> step2 done"), 500);
}

function step3(prev, cb) {
  setTimeout(() => cb(null, prev + " -> step3 done"), 500);
}

step1((err, r1) => {
  if (err) return console.error(err);
  step2(r1, (err, r2) => {
    if (err) return console.error(err);
    step3(r2, (err, r3) => {
      if (err) return console.error(err);
      console.log("Final:", r3);
    });
  });
});

function step1P() {
  return new Promise((resolve, reject) => {
    step1((err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

step1P()
  .then(res => console.log(res))
  .catch(err => console.error(err));

function step2P(prev) {
  return new Promise((resolve, reject) => {
    step2(prev, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

function step3P(prev) {
  return new Promise((resolve, reject) => {
    step3(prev, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

step1P()
  .then(r1 => step2P(r1))
  .then(r2 => step3P(r2))
  .then(r3 => console.log("Promise final:", r3))
  .catch(err => console.error("Promise error:", err))
  .finally(() => console.log("Promise chain finished"));

async function runSteps() {
  try {
    const r1 = await step1P();
    const r2 = await step2P(r1);
    const r3 = await step3P(r2);
    console.log("Async final:", r3);
  } catch (err) {
    console.error("Async error:", err);
  } finally {
    console.log("Async chain finished");
  }
}

runSteps();

function fetchUserP(id) {
  return new Promise((resolve, reject) => {
    const delay = 200 + Math.random() * 600;
    setTimeout(() => {
      if (Math.random() < 0.1) {
        return reject(new Error("Failure at fetchUser"));
      }
      resolve({ id, name: "User " + id });
    }, delay);
  });
}

function fetchPostsP(userId) {
  return new Promise((resolve, reject) => {
    const delay = 200 + Math.random() * 600;
    setTimeout(() => {
      if (Math.random() < 0.1) {
        return reject(new Error("Failure at fetchPosts"));
      }
      resolve([{ id: 1, title: "Post1", userId }]);
    }, delay);
  });
}

function fetchCommentsP(postId) {
  return new Promise((resolve, reject) => {
    const delay = 200 + Math.random() * 600;
    setTimeout(() => {
      if (Math.random() < 0.1) {
        return reject(new Error("Failure at fetchComments"));
      }
      resolve([{ id: 1, text: "Nice!", postId }]);
    }, delay);
  });
}

function loadUserWithPromises(userId) {
  fetchUserP(userId)
    .then(user =>
      fetchPostsP(user.id).then(posts => ({ user, posts }))
    )
    .then(({ user, posts }) =>
      fetchCommentsP(posts[0].id).then(comments => ({
        user,
        posts,
        comments
      }))
    )
    .then(({ user, posts, comments }) => {
      console.log(
        `Loaded with promises: ${user.name}, Post1, comments count: ${comments.length}`
      );
    })
    .catch(err => {
      console.error("Error:", err.message);
    })
    .finally(() => {
      console.log("Process finished");
    });
}

loadUserWithPromises(1);
