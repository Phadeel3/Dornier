import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { router, usePage } from '@inertiajs/react';
import { Trash2, Upload, FileImage } from 'lucide-react';
import { toast } from 'sonner';

interface SignatureUploadProps {
    userSignature?: {
        id: number;
        signature_path: string;
        original_filename: string;
        uploaded_at: string;
        signature_url: string;
    };
    canUploadSignature: boolean;
}

export default function SignatureUpload({ userSignature, canUploadSignature }: SignatureUploadProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    if (!canUploadSignature) {
        return null; // Don't render anything if user doesn't have permission
    }

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                toast.error('Please select an image file');
                return;
            }

            // Validate file size (2MB max)
            if (file.size > 2 * 1024 * 1024) {
                toast.error('File size must be less than 2MB');
                return;
            }

            setSelectedFile(file);
            
            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setPreviewUrl(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpload = () => {
        if (!selectedFile) return;

        setUploading(true);
        
        const formData = new FormData();
        formData.append('signature', selectedFile);

        router.post('/settings/signature/upload', formData, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Signature uploaded successfully');
                setSelectedFile(null);
                setPreviewUrl(null);
                // Reset file input
                const fileInput = document.getElementById('signature-upload') as HTMLInputElement;
                if (fileInput) fileInput.value = '';
            },
            onError: (errors) => {
                toast.error(errors.signature || 'Failed to upload signature');
            },
            onFinish: () => {
                setUploading(false);
            }
        });
    };

    const handleDelete = () => {
        if (!confirm('Are you sure you want to delete your signature?')) return;

        setDeleting(true);

        router.delete('/settings/signature/delete', {
            onSuccess: () => {
                toast.success('Signature deleted successfully');
            },
            onError: () => {
                toast.error('Failed to delete signature');
            },
            onFinish: () => {
                setDeleting(false);
            }
        });
    };

    const cancelSelection = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        // Reset file input
        const fileInput = document.getElementById('signature-upload') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileImage className="h-5 w-5" />
                    Digital Signature
                </CardTitle>
                <CardDescription>
                    Upload your digital signature for document approval. Only PNG, JPG, and JPEG files are supported (max 2MB).
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Current Signature Display */}
                {userSignature && !selectedFile && (
                    <div className="space-y-4">
                        <div>
                            <Label className="text-sm font-medium">Current Signature</Label>
                            <div className="mt-2 p-4 border rounded-lg bg-gray-50">
                                <img 
                                    src={userSignature.signature_url} 
                                    alt="Your signature" 
                                    className="max-h-20 max-w-full object-contain border"
                                />
                                <p className="text-xs text-gray-500 mt-2">
                                    Uploaded: {new Date(userSignature.uploaded_at).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                        
                        <Button 
                            variant="destructive" 
                            size="sm"
                            onClick={handleDelete}
                            disabled={deleting}
                            className="flex items-center gap-2"
                        >
                            <Trash2 className="h-4 w-4" />
                            {deleting ? 'Deleting...' : 'Delete Signature'}
                        </Button>
                    </div>
                )}

                {/* Upload Section */}
                <div className="space-y-4">
                    <div>
                        <Label htmlFor="signature-upload" className="text-sm font-medium">
                            {userSignature ? 'Replace Signature' : 'Upload Signature'}
                        </Label>
                        <Input
                            id="signature-upload"
                            type="file"
                            accept="image/png,image/jpg,image/jpeg"
                            onChange={handleFileSelect}
                            className="mt-2"
                        />
                    </div>

                    {/* Preview Selected File */}
                    {selectedFile && previewUrl && (
                        <div className="space-y-4">
                            <div>
                                <Label className="text-sm font-medium">Preview</Label>
                                <div className="mt-2 p-4 border rounded-lg bg-gray-50">
                                    <img 
                                        src={previewUrl} 
                                        alt="Signature preview" 
                                        className="max-h-20 max-w-full object-contain border"
                                    />
                                    <p className="text-xs text-gray-500 mt-2">
                                        File: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button 
                                    onClick={handleUpload}
                                    disabled={uploading}
                                    className="flex items-center gap-2"
                                >
                                    <Upload className="h-4 w-4" />
                                    {uploading ? 'Uploading...' : 'Upload Signature'}
                                </Button>
                                
                                <Button 
                                    variant="outline" 
                                    onClick={cancelSelection}
                                    disabled={uploading}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Help Text */}
                <Alert>
                    <AlertDescription className="text-sm">
                        <strong>Tips for a good signature:</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                            <li>Use a white or transparent background</li>
                            <li>Sign with a dark pen for best visibility</li>
                            <li>Crop closely around your signature</li>
                            <li>Ensure the image is clear and not blurry</li>
                        </ul>
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    );
}