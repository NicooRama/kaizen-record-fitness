import type { Meta, StoryObj } from '@storybook/react';
import { ExerciseVideoForm } from './ExerciseVideoForm';
import { Formik, Form } from 'formik';

// Mock video data
const mockVideoWithFile = {
    file: new File(['mock video content'], 'exercise-demo.mp4', { type: 'video/mp4' }),
    url: '',
    storedUrl: ''
};

const mockVideoWithUrl = {
    file: null,
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    storedUrl: ''
};

const mockVideoWithStoredUrl = {
    file: null,
    url: '',
    storedUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
};

const mockVideoWithYouTubeUrl = {
    file: null,
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    storedUrl: ''
};

const emptyVideo = {
    file: null,
    url: '',
    storedUrl: ''
};

const meta: Meta<typeof ExerciseVideoForm> = {
    title: 'Exercises/ExerciseForm/ExerciseVideoForm',
    component: ExerciseVideoForm,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component: 'A form component for managing exercise videos. Allows users to upload video files, provide URLs, and capture screenshots from videos.'
            }
        }
    },
    tags: ['autodocs'],
    argTypes: {
        video: {
            description: 'Video object containing file, url, or storedUrl',
            control: false
        },
        index: {
            description: 'Index of the video in the array',
            control: { type: 'number', min: 0, max: 10 }
        },
        remove: {
            description: 'Function to remove the video from the list',
            action: 'remove'
        }
    },
    decorators: [
        (Story) => (
            <Formik
                initialValues={{
                    videos: [
                        { file: null, url: '', storedUrl: '' }
                    ]
                }}
                onSubmit={() => { }}
            >
                <div style={{ maxWidth: 500, margin: '20px' }}>
                    <Story />
                </div>
            </Formik>
        )
    ]
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        video: emptyVideo,
        index: 0,
        remove: (index: number) => console.log('Remove video at index:', index)
    },
    parameters: {
        docs: {
            description: {
                story: 'Default state with no video loaded. Shows the form inputs for uploading a file or providing a URL.'
            }
        }
    }
};

export const WithVideoUrl: Story = {
    args: {
        video: mockVideoWithUrl,
        index: 0,
        remove: (index: number) => console.log('Remove video at index:', index)
    },
    parameters: {
        docs: {
            description: {
                story: 'Video form with a direct video URL loaded. Shows the video player with controls.'
            }
        }
    }
};

export const WithStoredUrl: Story = {
    args: {
        video: mockVideoWithStoredUrl,
        index: 1,
        remove: (index: number) => console.log('Remove video at index:', index)
    },
    parameters: {
        docs: {
            description: {
                story: 'Video form with a stored video URL. Demonstrates how previously uploaded videos are displayed.'
            }
        }
    }
};

export const WithYouTubeUrl: Story = {
    args: {
        video: mockVideoWithYouTubeUrl,
        index: 0,
        remove: (index: number) => console.log('Remove video at index:', index)
    },
    parameters: {
        docs: {
            description: {
                story: 'Video form with a YouTube URL. Shows how YouTube videos are embedded using VideoFrame component.'
            }
        }
    }
};

export const WithFile: Story = {
    args: {
        video: mockVideoWithFile,
        index: 2,
        remove: (index: number) => console.log('Remove video at index:', index)
    },
    parameters: {
        docs: {
            description: {
                story: 'Video form with an uploaded file. Note: In Storybook, the file object is mocked and may not display the actual video.'
            }
        }
    }
};

export const MultipleVideos: Story = {
    render: () => (
        <Formik
            initialValues={{
                videos: [
                    { file: null, url: '', storedUrl: '' },
                    { file: null, url: '', storedUrl: '' },
                    { file: null, url: '', storedUrl: '' }
                ]
            }}
            onSubmit={() => { }}
        >
            <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
                <ExerciseVideoForm
                    video={mockVideoWithUrl}
                    index={0}
                    remove={(index: number) => console.log('Remove video at index:', index)}
                />
                <ExerciseVideoForm
                    video={mockVideoWithYouTubeUrl}
                    index={1}
                    remove={(index: number) => console.log('Remove video at index:', index)}
                />
                <ExerciseVideoForm
                    video={emptyVideo}
                    index={2}
                    remove={(index: number) => console.log('Remove video at index:', index)}
                />
            </div>
        </Formik>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Multiple video forms showing different states side by side. Demonstrates how the component works in a list scenario.'
            }
        }
    }
};

export const WithScreenshot: Story = {
    args: {
        video: mockVideoWithUrl,
        index: 0,
        remove: (index: number) => console.log('Remove video at index:', index)
    },
    parameters: {
        docs: {
            description: {
                story: 'Video form ready for screenshot capture. Click "Tomar screenshot" button to capture a frame from the video.'
            }
        }
    },
    play: async ({ canvasElement }) => {
        // Note: Screenshot functionality requires user interaction with the video
        // The canvas and video elements are present but screenshot capture needs manual testing
    }
};

export const HighIndex: Story = {
    args: {
        video: mockVideoWithStoredUrl,
        index: 5,
        remove: (index: number) => console.log('Remove video at index:', index)
    },
    parameters: {
        docs: {
            description: {
                story: 'Video form with a higher index number, showing how the component handles different positions in a list.'
            }
        }
    }
};
