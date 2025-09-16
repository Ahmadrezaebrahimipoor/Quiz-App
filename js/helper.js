const formatData = (questions) => {
  const result = questions.map((item) => {
    const myObject = { question: item.question };
    const listAnswers = [...item.incorrect_answers];
    const correctAnwerIndex = Math.floor(Math.random() * 4);
    const correctAnwer = item.correct_answer;
    listAnswers.splice(correctAnwerIndex, 0, correctAnwer);
    myObject.anwers = listAnswers;
    myObject.correctAnwerIndex = correctAnwerIndex;
    return myObject;
  });
  return result;
};

export default formatData;