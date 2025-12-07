const Storage = require('./Storage');

class CalorieTracker {
  #calorielimit = Storage.getCalorieLimit(2200);
  #totalCalories = Storage.getTotalCalories(0);
  #meals = Storage.getMeals();
  #workouts = Storage.getWorkouts();
  constructor() {
    this.#displayCaloriesTotal();
    this.#displayCaloriesLimit();
    this.#displayCaloriesConsumed();
    this.#displayCaloriesBurned();
    this.#displayCaloriesRemaing();
    this.#displayCalorieProgress();
  }
  //          PUBLIC METHODS
  addMeal(meal) {
    this.#meals.push(meal);
    this.#totalCalories += meal.calories;
    Storage.setTotalCalories(this.#totalCalories);
    Storage.saveMeal(meal);
    this.#displayNewMeal(meal);
    this.#render();
  }
  addWorkout(workout) {
    this.#workouts.push(workout);
    this.#totalCalories -= workout.calories;
    Storage.setTotalCalories(this.#totalCalories);
    Storage.saveWorkout(workout);
    this.#displayNewWorkouts(workout);
    this.#render();
  }
  removeMeal(id) {
    const index = this.#meals.findIndex((meal) => meal.id === id);
    if (index != -1) {
      const meal = this.#meals[index];
      this.#totalCalories -= meal.calories;
      Storage.setTotalCalories(this.#totalCalories);

      this.#meals.splice(index, 1);
      Storage.removeMeal(id);
      this.#render();
    }
  }
  removeWorkout(id) {
    const index = this.#workouts.findIndex((workout) => workout.id === id);
    if (index != -1) {
      const workout = this.#workouts[index];
      this.#totalCalories += workout.calories;
      Storage.setTotalCalories(this.#totalCalories);

      this.#workouts.splice(index, 1);
      Storage.removeWorkout(id);
      this.#render();
    }
  }
  reset() {
    this.#totalCalories = 0;
    this.#meals = [];
    this.#workouts = [];
    Storage.resetStorage();
    this.#render();
  }
  setLimit(calLimit) {
    this.#calorielimit = calLimit;
    Storage.setCalorieLimit(calLimit);
    this.#displayCaloriesLimit();
    this.#render();
  }
  loadItems() {
    this.#meals.forEach((meal) => {
      this.#displayNewMeal(meal);
    });
    this.#workouts.forEach((workout) => {
      this.#displayNewWorkouts(workout);
    });
  }

  //      PRIVATE METHODS
  #displayCaloriesTotal() {
    const totalCalEl = document.querySelector('#calories-total');
    totalCalEl.textContent = this.#totalCalories;
  }
  #displayCaloriesLimit() {
    const calLimitEl = document.querySelector('#calories-limit');
    calLimitEl.textContent = this.#calorielimit;
    document
      .querySelector('#limit')
      .setAttribute('placeholder', this.#calorielimit);
  }
  #displayCaloriesConsumed() {
    const calConsumedEl = document.querySelector('#calories-consumed');
    const consumed = this.#meals.reduce(
      (total, meal) => total + meal.calories,
      0
    );

    calConsumedEl.textContent = consumed;
  }
  #displayCaloriesBurned() {
    const calBurnedEl = document.querySelector('#calories-burned');
    const burned = this.#workouts.reduce(
      (total, workout) => total + workout.calories,
      0
    );
    calBurnedEl.textContent = burned;
  }
  #displayCaloriesRemaing() {
    const calRemainEl = document.querySelector('#calories-remaining');
    const progEl = document.querySelector('#calorie-progress');

    const remaining = this.#calorielimit - this.#totalCalories;

    calRemainEl.innerHTML = remaining;

    if (remaining <= 0) {
      calRemainEl.parentElement.parentElement.classList.remove('bg-light');
      calRemainEl.parentElement.parentElement.classList.add('bg-danger');
      progEl.classList.remove('bg-success');
      progEl.classList.add('bg-danger');
    } else {
      calRemainEl.parentElement.parentElement.classList.remove('bg-danger');
      calRemainEl.parentElement.parentElement.classList.add('bg-light');
      progEl.classList.remove('bg-danger');
      progEl.classList.add('bg-success');
    }
  }

  #displayCalorieProgress() {
    const progEl = document.querySelector('#calorie-progress');
    const percentage = (this.#totalCalories / this.#calorielimit) * 100;

    const width = Math.min(percentage, 100);
    progEl.style.width = `${width}%`;
  }

  #displayNewMeal(meal) {
    const mealsEl = document.querySelector('#meal-items');
    const mealEl = document.createElement('div');
    mealEl.classList.add('card', 'my-2');
    mealEl.setAttribute('data-id', meal.id);
    mealEl.innerHTML = `
        <div class="card-body">
                <div class="d-flex align-items-center justify-content-between">
                  <h4 class="mx-1">${meal.name}</h4>
                  <div
                    class="fs-1 bg-primary text-white text-center rounded-2 px-2 px-sm-5"
                  >
                    ${meal.calories}
                  </div>
                  <button class="delete btn btn-danger btn-sm mx-2">
                    <i class="fa-solid fa-xmark"></i>
                  </button>
                </div>
              </div>
        `;
    mealsEl.appendChild(mealEl);
  }
  #displayNewWorkouts(workout) {
    const workoutsEl = document.querySelector('#workout-items');
    const workoutEl = document.createElement('div');
    workoutEl.classList.add('card', 'my-2');
    workoutEl.setAttribute('data-id', workout.id);
    workoutEl.innerHTML = `
        <div class="card-body">
                <div class="d-flex align-items-center justify-content-between">
                  <h4 class="mx-1">${workout.name}</h4>
                  <div
                    class="fs-1 bg-secondary text-white text-center rounded-2 px-2 px-sm-5"
                  >
                    ${workout.calories}
                  </div>
                  <button class="delete btn btn-danger btn-sm mx-2">
                    <i class="fa-solid fa-xmark"></i>
                  </button>
                </div>
              </div>
        `;
    workoutsEl.appendChild(workoutEl);
  }

  #render() {
    this.#displayCaloriesTotal();
    this.#displayCaloriesConsumed();
    this.#displayCaloriesBurned();
    this.#displayCaloriesRemaing();
    this.#displayCalorieProgress();
  }
  // get totalCalories() {
  // 	return this.#totalCalories;
  // }
  // get workouts() {
  // 	return this.#workouts;
  // }
  // get meals() {
  // 	return this.#meals;
  // }
}

module.exports = CalorieTracker;
