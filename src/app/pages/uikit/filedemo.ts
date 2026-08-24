import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MessageService } from '@wawjs/ngx-prime/api';
import { ButtonDirective, ButtonLabel } from '@wawjs/ngx-prime/button';
import {
    FileUploadDirective,
    FileUploadQueueDirective,
    FileUploadChooseDirective,
    FileUploadUploadDirective,
    FileUploadCancelDirective,
    FileUploadDropZoneDirective
} from '@wawjs/ngx-prime/fileupload';
import { ToastModule } from '@wawjs/ngx-prime/toast';

@Component({
    selector: 'app-file-demo',
    standalone: true,
    imports: [
        CommonModule,
        ToastModule,
        ButtonDirective,
        ButtonLabel,
        FileUploadDirective,
        FileUploadQueueDirective,
        FileUploadChooseDirective,
        FileUploadUploadDirective,
        FileUploadCancelDirective,
        FileUploadDropZoneDirective
    ],
    template: `<p-toast />
        <div class="grid grid-cols-12 gap-8">
            <div class="col-span-full lg:col-span-6">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">Advanced</div>
                    <input #advancedUploader="pFileUpload" type="file" pFileUpload [(value)]="advancedFiles" multiple accept="image/*" maxFileSize="1000000" aria-label="Choose images" />
                    <div
                        #advancedQueue="pFileUploadQueue"
                        class="contents"
                        [pFileUploadQueue]="advancedUploader"
                        name="demo[]"
                        url="https://www.primefaces.org/cdn/api/upload.php"
                        (onUpload)="onUpload($event)"
                    >
                        <div class="flex items-center gap-2 mb-4">
                            <button [pFileUploadChoose]="advancedQueue">Choose</button>
                            <button [pFileUploadUpload]="advancedQueue">Upload</button>
                            <button [pFileUploadCancel]="advancedQueue">Cancel</button>
                        </div>
                        <div [pFileUploadDropZone]="advancedQueue" class="w-full border-1 border-dashed border-surface-300 p-3">
                            @if (!advancedQueue.files().length) {
                                <div>Drag and drop files to here to upload.</div>
                            } @else {
                                <div class="flex flex-col gap-2">
                                    @for (file of advancedQueue.files(); track file.name) {
                                        <div class="flex items-center gap-2">
                                            <span>{{ file.name }}</span>
                                            <span>({{ file.size }} bytes)</span>
                                        </div>
                                    }
                                </div>
                            }
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-span-full lg:col-span-6">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">Basic</div>
                    <div class="flex flex-col gap-4 items-center justify-center">
                        <input #basicUploader="pFileUpload" type="file" pFileUpload [(value)]="basicFiles" accept="image/*" maxFileSize="1000000" aria-label="Choose image" />
                        <div #basicQueue="pFileUploadQueue" class="contents" [pFileUploadQueue]="basicUploader" name="demo[]" url="https://www.primefaces.org/cdn/api/upload.php" (onUpload)="onUpload($event)">
                            <button [pFileUploadChoose]="basicQueue"><i class="pi pi-upload"></i> Choose</button>
                            @if (basicQueue.files().length) {
                                <span>{{ basicQueue.files()[0].name }}</span>
                            }
                        </div>
                        <button pButton (click)="basicQueue.upload()" severity="secondary">
                            <span pButtonLabel>Upload</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>`,
    changeDetection: ChangeDetectionStrategy.Eager,
    providers: [MessageService]
})
export class FileDemo {
    advancedFiles: File[] = [];
    basicFiles: File[] = [];
    uploadedFiles: any[] = [];

    constructor(private messageService: MessageService) {}

    onUpload(event: { originalEvent: Event; files: File[] }) {
        for (const file of event.files) {
            this.uploadedFiles.push(file);
        }

        this.messageService.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded' });
    }

    onBasicUpload() {
        this.messageService.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded with Basic Mode' });
    }
}
