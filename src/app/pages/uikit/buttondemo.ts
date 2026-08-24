import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MenuItem } from '@wawjs/ngx-prime/api';
import { ButtonDirective, ButtonLabel, ButtonIcon } from '@wawjs/ngx-prime/button';
import { ButtonGroupModule } from '@wawjs/ngx-prime/buttongroup';
import { SplitButtonModule } from '@wawjs/ngx-prime/splitbutton';

@Component({
    selector: 'app-button-demo',
    standalone: true,
    imports: [ButtonDirective, ButtonLabel, ButtonIcon, ButtonGroupModule, SplitButtonModule],
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `<div class="flex flex-col md:flex-row gap-8">
        <div class="md:w-1/2">
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Default</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton><span pButtonLabel>Submit</span></button>
                    <button pButton [disabled]="true"><span pButtonLabel>Disabled</span></button>
                    <button pButton class="p-button-link"><span pButtonLabel>Link</span></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Severities</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton><span pButtonLabel>Primary</span></button>
                    <button pButton severity="secondary"><span pButtonLabel>Secondary</span></button>
                    <button pButton severity="success"><span pButtonLabel>Success</span></button>
                    <button pButton severity="info"><span pButtonLabel>Info</span></button>
                    <button pButton severity="warn"><span pButtonLabel>Warn</span></button>
                    <button pButton severity="help"><span pButtonLabel>Help</span></button>
                    <button pButton severity="danger"><span pButtonLabel>Danger</span></button>
                    <button pButton severity="contrast"><span pButtonLabel>Contrast</span></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Text</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton text><span pButtonLabel>Primary</span></button>
                    <button pButton severity="secondary" text><span pButtonLabel>Secondary</span></button>
                    <button pButton severity="success" text><span pButtonLabel>Success</span></button>
                    <button pButton severity="info" text><span pButtonLabel>Info</span></button>
                    <button pButton severity="warn" text><span pButtonLabel>Warn</span></button>
                    <button pButton severity="help" text><span pButtonLabel>Help</span></button>
                    <button pButton severity="danger" text><span pButtonLabel>Danger</span></button>
                    <button pButton text><span pButtonLabel>Plain</span></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Outlined</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton outlined><span pButtonLabel>Primary</span></button>
                    <button pButton severity="secondary" outlined><span pButtonLabel>Secondary</span></button>
                    <button pButton severity="success" outlined><span pButtonLabel>Success</span></button>
                    <button pButton severity="info" outlined><span pButtonLabel>Info</span></button>
                    <button pButton severity="warn" outlined><span pButtonLabel>warn</span></button>
                    <button pButton severity="help" outlined><span pButtonLabel>Help</span></button>
                    <button pButton severity="danger" outlined><span pButtonLabel>Danger</span></button>
                    <button pButton severity="contrast" outlined><span pButtonLabel>Contrast</span></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Group</div>
                <div class="flex flex-wrap gap-2">
                    <p-buttongroup>
                        <button pButton><i class="pi pi-check" pButtonIcon></i><span pButtonLabel>Save</span></button>
                        <button pButton><i class="pi pi-trash" pButtonIcon></i><span pButtonLabel>Delete</span></button>
                        <button pButton><i class="pi pi-times" pButtonIcon></i><span pButtonLabel>Cancel</span></button>
                    </p-buttongroup>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">SplitButton</div>
                <div class="flex flex-wrap gap-2">
                    <p-splitbutton label="Save" [model]="items"></p-splitbutton>
                    <p-splitbutton label="Save" [model]="items" severity="secondary"></p-splitbutton>
                    <p-splitbutton label="Save" [model]="items" severity="success"></p-splitbutton>
                    <p-splitbutton label="Save" [model]="items" severity="info"></p-splitbutton>
                    <p-splitbutton label="Save" [model]="items" severity="warn"></p-splitbutton>
                    <p-splitbutton label="Save" [model]="items" severity="help"></p-splitbutton>
                    <p-splitbutton label="Save" [model]="items" severity="danger"></p-splitbutton>
                    <p-splitbutton label="Save" [model]="items" severity="contrast"></p-splitbutton>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Templating</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton type="button">
                        <img alt="logo" src="https://primefaces.org/cdn/primeng/images/logo.svg" style="width: 1.5rem" />
                    </button>
                    <button pButton type="button" outlined severity="success">
                        <img alt="logo" src="https://primefaces.org/cdn/primeng/images/logo.svg" style="width: 1.5rem" />
                        <span class="text-bold">ngx-prime</span>
                    </button>
                </div>
            </div>
        </div>
        <div class="md:w-1/2">
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Icons</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton><i class="pi pi-bookmark" pButtonIcon></i></button>
                    <button pButton><i class="pi pi-bookmark" pButtonIcon></i><span pButtonLabel>Bookmark</span></button>
                    <button pButton iconPos="right"><span pButtonLabel>Bookmark</span><i class="pi pi-bookmark" pButtonIcon></i></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Raised</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton raised><span pButtonLabel>Primary</span></button>
                    <button pButton severity="secondary" raised><span pButtonLabel>Secondary</span></button>
                    <button pButton severity="success" raised><span pButtonLabel>Success</span></button>
                    <button pButton severity="info" raised><span pButtonLabel>Info</span></button>
                    <button pButton severity="warn" raised><span pButtonLabel>Warn</span></button>
                    <button pButton severity="help" raised><span pButtonLabel>Help</span></button>
                    <button pButton severity="danger" raised><span pButtonLabel>Danger</span></button>
                    <button pButton severity="contrast" raised><span pButtonLabel>Contrast</span></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Rounded</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton rounded><span pButtonLabel>Primary</span></button>
                    <button pButton severity="secondary" rounded><span pButtonLabel>Secondary</span></button>
                    <button pButton severity="success" rounded><span pButtonLabel>Success</span></button>
                    <button pButton severity="info" rounded><span pButtonLabel>Info</span></button>
                    <button pButton severity="warn" rounded><span pButtonLabel>Warn</span></button>
                    <button pButton severity="help" rounded><span pButtonLabel>Help</span></button>
                    <button pButton severity="danger" rounded><span pButtonLabel>Danger</span></button>
                    <button pButton severity="contrast" rounded><span pButtonLabel>Contrast</span></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Rounded Icons</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton rounded><i class="pi pi-check" pButtonIcon></i></button>
                    <button pButton severity="secondary" rounded><i class="pi pi-bookmark" pButtonIcon></i></button>
                    <button pButton severity="success" rounded><i class="pi pi-search" pButtonIcon></i></button>
                    <button pButton severity="info" rounded><i class="pi pi-user" pButtonIcon></i></button>
                    <button pButton severity="warn" rounded><i class="pi pi-bell" pButtonIcon></i></button>
                    <button pButton severity="help" rounded><i class="pi pi-heart" pButtonIcon></i></button>
                    <button pButton severity="danger" rounded><i class="pi pi-times" pButtonIcon></i></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Rounded Text</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton text raised rounded><i class="pi pi-check" pButtonIcon></i></button>
                    <button pButton severity="secondary" text raised rounded><i class="pi pi-bookmark" pButtonIcon></i></button>
                    <button pButton severity="success" text raised rounded><i class="pi pi-search" pButtonIcon></i></button>
                    <button pButton severity="info" text raised rounded><i class="pi pi-user" pButtonIcon></i></button>
                    <button pButton severity="warn" text raised rounded><i class="pi pi-bell" pButtonIcon></i></button>
                    <button pButton severity="help" text raised rounded><i class="pi pi-heart" pButtonIcon></i></button>
                    <button pButton severity="danger" text raised rounded><i class="pi pi-times" pButtonIcon></i></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Rounded Outlined</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton rounded outlined><i class="pi pi-check" pButtonIcon></i></button>
                    <button pButton severity="secondary" rounded outlined><i class="pi pi-bookmark" pButtonIcon></i></button>
                    <button pButton severity="success" rounded outlined><i class="pi pi-search" pButtonIcon></i></button>
                    <button pButton severity="info" rounded outlined><i class="pi pi-user" pButtonIcon></i></button>
                    <button pButton severity="warn" rounded outlined><i class="pi pi-bell" pButtonIcon></i></button>
                    <button pButton severity="help" rounded outlined><i class="pi pi-heart" pButtonIcon></i></button>
                    <button pButton severity="danger" rounded outlined><i class="pi pi-times" pButtonIcon></i></button>
                </div>
            </div>
            <div class="card flex flex-col gap-4">
                <div class="font-semibold text-xl">Loading</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton type="button" [loading]="loading[0]" (click)="load(0)"><i class="pi pi-search" pButtonIcon></i><span pButtonLabel>Search</span></button>
                    <button pButton type="button" iconPos="right" [loading]="loading[1]" (click)="load(1)"><span pButtonLabel>Search</span><i class="pi pi-search" pButtonIcon></i></button>
                    <button pButton type="button" styleClass="h-full" [loading]="loading[2]" (click)="load(2)"><i class="pi pi-search" pButtonIcon></i></button>
                    <button pButton type="button" [loading]="loading[3]" (click)="load(3)"><span pButtonLabel>Search</span></button>
                </div>
            </div>
        </div>
    </div> `
})
export class ButtonDemo implements OnInit {
    items: MenuItem[] = [];

    loading = [false, false, false, false];

    ngOnInit() {
        this.items = [{ label: 'Update', icon: 'pi pi-refresh' }, { label: 'Delete', icon: 'pi pi-times' }, { label: 'Angular.io', icon: 'pi pi-info', url: 'http://angular.io' }, { separator: true }, { label: 'Setup', icon: 'pi pi-cog' }];
    }

    load(index: number) {
        this.loading[index] = true;
        setTimeout(() => (this.loading[index] = false), 1000);
    }
}
