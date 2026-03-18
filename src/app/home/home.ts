import { NgClass } from '@angular/common';
import { Component, computed, HostListener, inject, OnInit } from '@angular/core';
import { ThemeService } from '../core/services/theme';
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-home',
imports: [NgClass],
templateUrl: './home.html',
styleUrl: './home.css',
})
export class Home implements OnInit {

all = true;
frontend = false;
backend = false;
database = false;
cloud = false;
operatingsystem = false;
tools = false;
TechnicalSkills_Category: string = 'All'
private themeService = inject(ThemeService);

isScrolled = false;

@HostListener('window:scroll', [])
onScroll() {
const scrollTop = window.scrollY;
const docHeight = document.documentElement.scrollHeight - window.innerHeight;

const scrollPercent = (scrollTop / docHeight) * 100;

this.isScrolled = scrollPercent > 30;
}

scrollTo(sectionId: string) {
const element = document.getElementById(sectionId);
if (element) {
element.scrollIntoView({ behavior: 'smooth' });
}
}

ngOnInit() {
this.Technical_Skills_Category('All');
}

isDark = computed(() =>
this.themeService.currentTheme() === 'dark'
);

toggleTheme(event: Event) {
const checked = (event.target as HTMLInputElement).checked;
this.themeService.setTheme(checked ? 'dark' : 'light');
}

Technical_Skills_Category(category: string) {
this.TechnicalSkills_Category = category;

switch (category) {
case 'All':
this.TechnicalSkills_All();
break;

case 'Frontend':
this.TechnicalSkills_Frontend();
break;

case 'Backend':
this.TechnicalSkills_Backend();
break;

case 'Database':
this.TechnicalSkills_Database();
break;

case 'Cloud':
this.TechnicalSkills_Cloud();
break;

case 'OperatingSystem':
this.TechnicalSkills_OperatingSystem();
break;

case 'Tools':
this.TechnicalSkills_Tools();
break;

}
}

TechnicalSkills_All() {
this.all = true;
this.frontend = true;
this.backend = true;
this.database = true;
this.cloud = true;
this.operatingsystem = true;
this.tools = true;
}

TechnicalSkills_Frontend() {
this.all = false;
this.frontend = true;
this.backend = false;
this.database = false;
this.cloud = false;
this.operatingsystem = false;
this.tools = false;
}

TechnicalSkills_Backend() {
this.all = false;
this.frontend = false;
this.backend = true;
this.database = false;
this.cloud = false;
this.operatingsystem = false;
this.tools = false;
}

TechnicalSkills_Database() {
this.all = false;
this.frontend = false;
this.backend = false;
this.database = true;
this.cloud = false;
this.operatingsystem = false;
this.tools = false;
}

TechnicalSkills_Cloud() {
this.all = false;
this.frontend = false;
this.backend = false;
this.database = false;
this.cloud = true;
this.operatingsystem = false;
this.tools = false;
}

TechnicalSkills_OperatingSystem() {
this.all = false;
this.frontend = false;
this.backend = false;
this.database = false;
this.cloud = false;
this.operatingsystem = true;
this.tools = false;
}

TechnicalSkills_Tools() {
this.all = false;
this.frontend = false;
this.backend = false;
this.database = false;
this.cloud = false;
this.operatingsystem = false;
this.tools = true;
}

}