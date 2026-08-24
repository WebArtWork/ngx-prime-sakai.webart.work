import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ConfirmationService, MessageService } from '@wawjs/ngx-prime/api';
import { ButtonDirective, ButtonLabel, ButtonIcon } from '@wawjs/ngx-prime/button';
import { DialogModule } from '@wawjs/ngx-prime/dialog';
import { ToastModule } from '@wawjs/ngx-prime/toast';
import { DrawerModule } from '@wawjs/ngx-prime/drawer';
import { Popover, PopoverModule } from '@wawjs/ngx-prime/popover';
import { ConfirmPopupModule } from '@wawjs/ngx-prime/confirmpopup';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';
import { FormsModule } from '@angular/forms';
import { TooltipModule } from '@wawjs/ngx-prime/tooltip';
import { SelectableRow, SortableColumn, SortIcon, Table } from '@wawjs/ngx-prime/table';
import { Product, ProductService } from '@/app/pages/service/product.service';

@Component({
    selector: 'app-overlay-demo',
    standalone: true,
    imports: [ToastModule, DialogModule, ButtonDirective, ButtonLabel, ButtonIcon, DrawerModule, PopoverModule, ConfirmPopupModule, InputTextModule, FormsModule, TooltipModule, Table, SortableColumn, SortIcon, SelectableRow, ToastModule],
    template: `<div class="flex flex-col md:flex-row gap-8">
        <div class="md:w-1/2">
            <div class="card">
                <div class="font-semibold text-xl mb-4">Dialog</div>
                <p-dialog header="Dialog" [(visible)]="display" [breakpoints]="{ '960px': '75vw' }" [style]="{ width: '30vw' }" [modal]="true">
                    <p class="leading-normal m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                    <ng-template #footer>
                        <button pButton (click)="close()"><span pButtonLabel>Save</span></button>
                    </ng-template>
                </p-dialog>
                <button pButton [style]="{ width: 'auto' }" (click)="open()"><span pButtonLabel>Show</span></button>
            </div>

            <div class="card">
                <div class="font-semibold text-xl mb-4">Popover</div>
                <div class="flex flex-wrap gap-2">
                    <button pButton type="button" (click)="toggleDataTable(op2, $event)"><span pButtonLabel>Show</span></button>
                    <p-popover #op2 id="overlay_panel" [style]="{ width: '450px' }">
                        <p-table [value]="products" selectionMode="single" [(selection)]="selectedProduct" dataKey="id" [rows]="5" [paginator]="true" (onRowSelect)="onProductSelect(op2, $event)">
                            <ng-template #header>
                                <tr>
                                    <th pSortableColumn="name" style="width: 33%;">
                                        Name
                                        <p-sortIcon field="name" />
                                    </th>
                                    <th style="width: 33%;">Image</th>
                                    <th pSortableColumn="price" style="width: 33%;">
                                        Price
                                        <p-sortIcon field="price" />
                                    </th>
                                </tr>
                            </ng-template>
                            <ng-template #body let-product>
                                <tr [pSelectableRow]="product">
                                    <td>{{ product.name }}</td>
                                    <td>
                                        <img [src]="'/demo/images/product/' + product.image" [alt]="product.name" class="w-16 shadow-sm" />
                                    </td>
                                    <td>{{ product.price }}</td>
                                </tr>
                            </ng-template>
                        </p-table>
                    </p-popover>
                    <p-toast />
                </div>
            </div>

            <div class="card">
                <div class="font-semibold text-xl mb-4">Tooltip</div>
                <div class="inline-flex gap-4">
                    <input pInputText type="text" placeholder="Username" pTooltip="Your username" />
                    <button pButton type="button" pTooltip="Click to proceed"><span pButtonLabel>Save</span></button>
                </div>
            </div>
        </div>
        <div class="md:w-1/2">
            <div class="card">
                <div class="font-semibold text-xl mb-4">Drawer</div>
                <p-drawer [(visible)]="visibleLeft" header="Drawer">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat.
                    </p>
                </p-drawer>

                <p-drawer [(visible)]="visibleRight" header="Drawer" position="right">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat.
                    </p>
                </p-drawer>

                <p-drawer [(visible)]="visibleTop" header="Drawer" position="top">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat.
                    </p>
                </p-drawer>

                <p-drawer [(visible)]="visibleBottom" header="Drawer" position="bottom">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat.
                    </p>
                </p-drawer>

                <p-drawer [(visible)]="visibleFull" header="Drawer" position="full">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat.
                    </p>
                </p-drawer>

                <button pButton (click)="visibleLeft = true" [style]="{ marginRight: '0.25em' }"><i class="pi pi-arrow-right" pButtonIcon></i></button>
                <button pButton (click)="visibleRight = true" [style]="{ marginRight: '0.25em' }"><i class="pi pi-arrow-left" pButtonIcon></i></button>
                <button pButton (click)="visibleTop = true" [style]="{ marginRight: '0.25em' }"><i class="pi pi-arrow-down" pButtonIcon></i></button>
                <button pButton (click)="visibleBottom = true" [style]="{ marginRight: '0.25em' }"><i class="pi pi-arrow-up" pButtonIcon></i></button>
                <button pButton (click)="visibleFull = true"><i class="pi pi-external-link" pButtonIcon></i></button>
            </div>

            <div class="card">
                <div class="font-semibold text-xl mb-4">ConfirmPopup</div>
                <p-confirmpopup key="confirm2"></p-confirmpopup>
                <button #popup pButton (click)="confirm($event)" class="mr-2"><i class="pi pi-check" pButtonIcon></i><span pButtonLabel>Confirm</span></button>
            </div>

            <div class="card">
                <div class="font-semibold text-xl mb-4">ConfirmDialog</div>
                <button pButton severity="danger" [style]="{ width: 'auto' }" (click)="openConfirmation()"><i class="pi pi-trash" pButtonIcon></i><span pButtonLabel>Delete</span></button>
                <p-dialog header="Confirmation" [(visible)]="displayConfirmation" [style]="{ width: '350px' }" [modal]="true">
                    <div class="flex items-center justify-center">
                        <i class="pi pi-exclamation-triangle mr-6" style="font-size: 2rem"> </i>
                        <span>Are you sure you want to proceed?</span>
                    </div>
                    <ng-template #footer>
                        <button pButton (click)="closeConfirmation()" text severity="secondary"><i class="pi pi-times" pButtonIcon></i><span pButtonLabel>No</span></button>
                        <button pButton (click)="closeConfirmation()" severity="danger" outlined autofocus><i class="pi pi-check" pButtonIcon></i><span pButtonLabel>Yes</span></button>
                    </ng-template>
                </p-dialog>
            </div>
        </div>
    </div>`,
    changeDetection: ChangeDetectionStrategy.Eager,
    providers: [ConfirmationService, MessageService, ProductService]
})
export class OverlayDemo implements OnInit {
    display: boolean = false;

    products: Product[] = [];

    visibleLeft: boolean = false;

    visibleRight: boolean = false;

    visibleTop: boolean = false;

    visibleBottom: boolean = false;

    visibleFull: boolean = false;

    displayConfirmation: boolean = false;

    selectedProduct!: Product;

    constructor(
        private productService: ProductService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService
    ) {}

    ngOnInit() {
        this.productService.getProductsSmall().then((products) => (this.products = products));
    }

    confirm(event: Event) {
        this.confirmationService.confirm({
            key: 'confirm2',
            target: event.target || new EventTarget(),
            message: 'Are you sure that you want to proceed?',
            icon: 'pi pi-exclamation-triangle',
            rejectButtonProps: {
                label: 'Cancel',
                severity: 'secondary',
                outlined: true
            },
            acceptButtonProps: {
                label: 'Save'
            },
            accept: () => {
                this.messageService.add({
                    severity: 'info',
                    summary: 'Confirmed',
                    detail: 'You have accepted'
                });
            },
            reject: () => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Rejected',
                    detail: 'You have rejected'
                });
            }
        });
    }

    open() {
        this.display = true;
    }

    close() {
        this.display = false;
    }

    toggleDataTable(op: Popover, event: any) {
        op.toggle(event);
    }

    onProductSelect(op: Popover, event: any) {
        op.hide();
        this.messageService.add({
            severity: 'info',
            summary: 'Product Selected',
            detail: event?.data.name,
            life: 3000
        });
    }

    openConfirmation() {
        this.displayConfirmation = true;
    }

    closeConfirmation() {
        this.displayConfirmation = false;
    }
}
