const calculateBeforeNDays = (date: Date, numbersBefore: number): Date => {
    date.setDate(date.getDate() - numbersBefore);
    return date;
};

export default calculateBeforeNDays;