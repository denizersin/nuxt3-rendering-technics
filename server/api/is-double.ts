export default defineEventHandler(async (event) => {
    console.log('is-double called')
    const random = Math.floor(Math.random() * 100);
    return random % 2 === 0;
});