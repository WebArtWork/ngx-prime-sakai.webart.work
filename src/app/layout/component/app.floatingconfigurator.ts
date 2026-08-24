import { Component, computed, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { ButtonDirective, ButtonIcon } from '@wawjs/ngx-prime/button';
import { StyleClassModule } from '@wawjs/ngx-prime/styleclass';
import { AppConfigurator } from './app.configurator';
import { LayoutService } from '@/app/layout/service/layout.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-floating-configurator',
    imports: [CommonModule, ButtonDirective, ButtonIcon, StyleClassModule, AppConfigurator],
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
        <div class="flex gap-4 top-8 right-8" [ngClass]="{ fixed: float() }">
            <button pButton type="button" (click)="toggleDarkMode()" [rounded]="true" severity="secondary"><i [class]="isDarkTheme() ? 'pi pi-moon' : 'pi pi-sun'" pButtonIcon></i></button>
            <div class="relative">
                <button pButton pStyleClass="@next" enterFromClass="hidden" enterActiveClass="animate-scalein" leaveToClass="hidden" leaveActiveClass="animate-fadeout" [hideOnOutsideClick]="true" type="button" rounded><i class="pi pi-palette" pButtonIcon></i></button>
                <app-configurator />
            </div>
        </div>
    `
})
export class AppFloatingConfigurator {
    LayoutService = inject(LayoutService);

    float = input<boolean>(true);

    isDarkTheme = computed(() => this.LayoutService.layoutConfig().darkTheme);

    toggleDarkMode() {
        this.LayoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    }
}
