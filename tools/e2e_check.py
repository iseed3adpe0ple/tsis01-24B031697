# Automated browser check (Playwright + Chrome). Usage: python3 tools/e2e_check.py <base_url> <out_dir> src/i18n
import json, sys, subprocess, time
from playwright.sync_api import sync_playwright
BASE = sys.argv[1]; OUT = sys.argv[2]
res = {}
def rec(k, v): res[k] = v; print(k, '=>', v)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    # mobile
    ctx = b.new_context(viewport={'width':375,'height':812}, locale='en-US')
    pg = ctx.new_page(); errs=[]
    pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE+'/'); pg.wait_for_timeout(600)
    rec('mobile_overflow', pg.evaluate('document.documentElement.scrollWidth - window.innerWidth'))
    pg.screenshot(path=OUT+'/mobile-en.png', full_page=False)
    pg.click('[data-testid=menu]'); pg.wait_for_timeout(200)
    rec('menu_expanded', pg.get_attribute('[data-testid=menu]','aria-expanded'))
    rec('lang_btn_visible_mobile', pg.is_visible('[data-testid=lang-kk]'))
    pg.screenshot(path=OUT+'/mobile-menu.png')
    pg.click('[data-testid=lang-kk]'); pg.wait_for_timeout(500)
    rec('kk_lang', pg.evaluate('document.documentElement.lang')); rec('kk_title', pg.title())
    rec('kk_overflow', pg.evaluate('document.documentElement.scrollWidth - window.innerWidth'))
    pg.screenshot(path=OUT+'/mobile-kk.png')
    for s in ['intro','education','subjects','activities','projects','plans','contact','privacy']:
        if pg.locator(f'[data-section={s}]').count()!=1: rec('missing_section', s)
    rec('img_without_alt', pg.evaluate('[...document.images].filter(i=>!i.alt).length'))
    rec('console_errors_mobile', errs[:])
    ctx.close()
    # desktop
    ctx = b.new_context(viewport={'width':1280,'height':800}, locale='en-US')
    pg = ctx.new_page(); errs=[]
    pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.goto(BASE+'/'); pg.wait_for_timeout(500)
    pg.screenshot(path=OUT+'/desktop-en.png')
    pg.click('[data-testid=lang-ru]'); pg.wait_for_timeout(500)
    rec('ru_lang', pg.evaluate('document.documentElement.lang')); rec('ru_title', pg.title())
    rec('ru_desc', pg.get_attribute('meta[name=description]','content')[:40])
    rec('ru_url', pg.url)
    pg.screenshot(path=OUT+'/desktop-ru.png')
    # remaining english text check: any data-i18n element whose text equals en dict value while in ru
    en = json.load(open(sys.argv[3]+'/en.json', encoding='utf-8'))
    left = pg.evaluate('''en=>[...document.querySelectorAll('[data-i18n]')].filter(e=>e.textContent===en[e.dataset.i18n] && !/^(Docker|GitHub|DB)/.test(e.textContent)).map(e=>e.dataset.i18n)''', en)
    rec('untranslated_in_ru', left)
    pg.reload(); pg.wait_for_timeout(500)
    rec('reload_lang', pg.evaluate('document.documentElement.lang'))
    pg.goto(BASE+'/?lang=kk'); pg.wait_for_timeout(500)
    rec('param_kk', pg.evaluate('document.documentElement.lang'))
    pg.click('[data-testid=lang-en]'); pg.wait_for_timeout(300)
    rec('en_back', pg.evaluate('document.documentElement.lang'))
    pg.click('a[href="#education"]'); pg.wait_for_timeout(900)
    rec('education_in_view', pg.evaluate('(()=>{const r=document.getElementById("education").getBoundingClientRect();return r.top>=-5 && r.top<200})()'))
    # form
    pg.click('#contact-form button[type=submit]'); pg.wait_for_timeout(200)
    rec('form_errors_en', [pg.text_content('#cf-name-error'), pg.text_content('#cf-email-error')])
    pg.click('[data-testid=lang-ru]'); pg.wait_for_timeout(300)
    rec('form_error_ru_retranslated', pg.text_content('#cf-email-error'))
    pg.fill('#cf-name','Test'); pg.fill('#cf-email','bad@'); pg.fill('#cf-message','Hello there friend')
    pg.click('#contact-form button[type=submit]'); pg.wait_for_timeout(200)
    rec('bad_email_err', pg.text_content('#cf-email-error'))
    pg.screenshot(path=OUT+'/desktop-form-errors-ru.png', full_page=False, clip=None)
    # keyboard
    pg.goto(BASE+'/?lang=en'); pg.wait_for_timeout(400)
    pg.keyboard.press('Tab')
    rec('first_tab', pg.evaluate('document.activeElement.className'))
    rec('console_errors_desktop', errs)
    pg.goto(BASE+'/404.html?lang=ru'); pg.wait_for_timeout(500)
    rec('p404_lang', pg.evaluate('document.documentElement.lang')); rec('p404_title', pg.title())
    rec('p404_buttons', pg.locator('[data-testid^=lang-]').count())
    pg.screenshot(path=OUT+'/404-ru.png')
    b.close()
json.dump(res, open(OUT+'/e2e-results.json','w'), ensure_ascii=False, indent=1)
