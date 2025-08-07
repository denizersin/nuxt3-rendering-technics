export default defineEventHandler(async (event) => {
    console.log('get-constant-number called')
    await new Promise((resolve) => setTimeout(resolve, 300));
    return 100;
});