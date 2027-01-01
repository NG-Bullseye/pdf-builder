import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { App } from './app';

// jsdom hat kein EventSource; der Test spricht mit keinem Server.
class SilentEventSource {
  close() {}
}

describe('App', () => {
  beforeEach(async () => {
    vi.stubGlobal('EventSource', SilentEventSource);
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideIonicAngular()],
    }).compileComponents();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('loads the document tree on start and shows its entries', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne('http://localhost:3001/api/tree')
      .flush([{ name: 'angebot.md', type: 'file', path: 'angebot.md' }]);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('.sidebar')?.textContent).toContain('angebot.md');
  });

  it('keeps Save and Generate disabled while no file is selected', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const buttons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('ion-toolbar ion-button'));
    expect(buttons.map((b) => [b.textContent?.trim(), (b as unknown as { disabled: boolean }).disabled])).toEqual([
      ['Save', true],
      ['Generate', true],
    ]);
  });
});
