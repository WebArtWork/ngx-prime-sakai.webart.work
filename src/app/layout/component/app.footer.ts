import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    standalone: true,
    selector: 'app-footer',
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `<div class="layout-footer">
        SAKAI by
        <a href="https://github.com/WebArtWork/ngx-prime" target="_blank" rel="noopener noreferrer" class="text-primary font-bold hover:underline">ngx-prime</a>
    </div>`
})
export class AppFooter {}
