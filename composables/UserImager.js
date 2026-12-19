export const UseImager = () => {
    const config = useRuntimeConfig();
    const Imager = (image) => {
        return config.public.apiBaseUrlFree + image;
    };

    return { Imager };
};