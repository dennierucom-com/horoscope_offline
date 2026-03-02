import { pipeline, env } from '@xenova/transformers';

// Skip local model check if we want to rely on the service worker and CDN
env.allowLocalModels = false;
env.useBrowserCache = true;

class AIInferenceWorker {
    static instance = null;
    static model = 'Xenova/gpt2'; // Using a small model for demonstration

    constructor() {
        this.generator = null;
        this.isInitializing = false;
    }

    async getInstance(progress_callback = null) {
        if (this.generator === null) {
            if (this.isInitializing) {
                // Wait for initialization to complete if already in progress
                while (this.isInitializing) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
                return this.generator;
            }

            this.isInitializing = true;
            try {
                this.generator = await pipeline('text-generation', AIInferenceWorker.model, {
                    progress_callback,
                });
            } finally {
                this.isInitializing = false;
            }
        }
        return this.generator;
    }

    async generateHoroscope(userData) {
        const { birthYear, birthMonth, birthHour } = userData;
        const generator = await this.getInstance();

        const prompt = `Birth Date: ${birthMonth}/${birthYear}, Hour: ${birthHour}. Generate a daily horoscope for today:`;

        const output = await generator(prompt, {
            max_new_tokens: 50,
            temperature: 0.7,
            do_sample: true,
        });

        return output[0].generated_text;
    }
}

const worker = new AIInferenceWorker();

self.addEventListener('message', async (event) => {
    const { type, data } = event.data;

    if (type === 'INITIALIZE') {
        try {
            await worker.getInstance((progress) => {
                self.postMessage({ type: 'PROGRESS', data: progress });
            });
            self.postMessage({ type: 'READY' });
        } catch (error) {
            self.postMessage({ type: 'ERROR', data: error.message });
        }
    }

    if (type === 'GENERATE') {
        try {
            const result = await worker.generateHoroscope(data);
            self.postMessage({ type: 'RESULT', data: result });
        } catch (error) {
            self.postMessage({ type: 'ERROR', data: error.message });
        }
    }
});
