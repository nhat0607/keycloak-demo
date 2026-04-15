<#import "template.ftl" as layout>
<@layout.registrationLayout 
    displayMessage=true
    displayInfo=realm.password && realm.registrationAllowed;
section>    
    <#if section = "header">
        <#-- Để trống để ẩn tiêu đề mặc định -->
    <#elseif section = "form">
        

        <div class="login-split-container">
            
            <#-- Cột Trái: Đồ họa -->
            <div class="login-left-pane">
                <canvas id="waveCanvas"></canvas>
                <div class="top-actions">
            
                    <#-- Nút Back (Quay lại trang trước đó bằng lịch sử trình duyệt) -->
                    <a href="javascript:history.back()" class="action-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" 
                            stroke="currentColor" stroke-width="2" 
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M3 10L12 3l9 7"/>
                            <path d="M5 10v10h14V10"/>
                            <path d="M9 20v-6h6v6"/>
                        </svg>
                    </a>

                    <#-- Nút Đổi Ngôn Ngữ (UI mới) -->
                    <#if realm.internationalizationEnabled && locale?? && locale.supported?size gt 1>
                        <div class="custom-dropdown">
                            <button type="button" class="action-btn dropdown-toggle" onclick="toggleLangMenu()">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                                </svg>
                                <span class="lang-text">${locale.current}</span>
                                <svg class="arrow-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </button>
                            
                            <ul class="dropdown-menu" id="langMenu">
                                <#list locale.supported as l>
                                    <li>
                                        <a href="${l.url}" class="<#if l.languageTag == locale.currentLanguageTag>active</#if>">
                                            ${l.label}
                                        </a>
                                    </li>
                                </#list>
                            </ul>
                        </div>
                    </#if>

                    <#-- Script để tắt/mở menu -->
                    <script>
                        function toggleLangMenu() {
                            document.getElementById("langMenu").classList.toggle("show");
                        }
                        // Click ra ngoài thì đóng menu
                        window.onclick = function(event) {
                            if (!event.target.closest('.custom-dropdown')) {
                                document.getElementById("langMenu").classList.remove('show');
                            }
                        }
                    </script>

                </div>
                <h2 style="margin: 0; font-size: 24px;">IRWorks</h2>
            </div>

            <#-- Cột Phải: Form đăng nhập -->
            <div class="login-right-pane">
                
            <div class="kc-form-header">
                <h1>${msg("loginTitle")}</h1>
                <p class="ir-subtitle">${msg("loginSubtitle")}</p>
            </div>

                <div id="kc-form">
                    <div id="kc-form-wrapper">
                        <#if realm.password>
                            <form id="kc-form-login" onsubmit="login.disabled = true; return true;" action="${url.loginAction}" method="post">
                                
                                <#-- Username / Email -->
                                <div class="${properties.kcFormGroupClass!}">
                                    <label for="username" class="${properties.kcLabelClass!}"><#if !realm.loginWithEmailAllowed>${msg("username")}<#elseif !realm.registrationEmailAsUsername>${msg("usernameOrEmail")}<#else>${msg("email")}</#if></label>
                                    <input tabindex="1" id="username" class="${properties.kcInputClass!}" name="username" value="${(login.username!'')}"  type="text" autofocus autocomplete="off" />
                                </div>

                                <#-- Password -->
                                <div class="${properties.kcFormGroupClass!}">
                                    <label for="password" class="${properties.kcLabelClass!}">${msg("password")}</label>
                                    <div class="${properties.kcInputGroup!}">
                                        <input tabindex="2" id="password" class="${properties.kcInputClass!}" name="password" type="password" autocomplete="off" />
                                    </div>
                                </div>

                                <#-- Remember Me & Forgot Password -->
                                <div class="${properties.kcFormGroupClass!} ${properties.kcFormSettingClass!}">
                                    <div id="kc-form-options">
                                        <#if realm.rememberMe && !usernameHidden??>
                                            <div class="checkbox">
                                                <label>
                                                    <#if login.rememberMe??>
                                                        <input tabindex="3" id="rememberMe" name="rememberMe" type="checkbox" checked> ${msg("rememberMe")}
                                                    <#else>
                                                        <input tabindex="3" id="rememberMe" name="rememberMe" type="checkbox"> ${msg("rememberMe")}
                                                    </#if>
                                                </label>
                                            </div>
                                        </#if>
                                    </div>
                                    <div class="${properties.kcFormOptionsWrapperClass!}">
                                        <#if realm.resetPasswordAllowed>
                                            <span><a tabindex="5" href="${url.loginResetCredentialsUrl}">${msg("doForgotPassword")}</a></span>
                                        </#if>
                                    </div>
                                </div>

                                <#if message?? && message.summary?? && (message.type != 'warning' || !isAppInitiatedAction??)>
                                    <div class="alert alert-${message.type}">
                                        <#if message.type = 'success'><span class="kc-feedback-text">✔️</span></#if>
                                        <#if message.type = 'warning'><span class="kc-feedback-text">⚠️</span></#if>
                                        <#if message.type = 'error'><span class="kc-feedback-text">❌</span></#if>
                                        <#if message.type = 'info'><span class="kc-feedback-text">ℹ️</span></#if>
                                        <span class="message-text">${kcSanitize(message.summary)?no_esc}</span>
                                    </div>
                                </#if>

                                <#-- Nút Đăng nhập -->
                                <div id="kc-form-buttons" class="${properties.kcFormGroupClass!}">
                                    <input type="hidden" id="id-hidden-input" name="credentialId" <#if auth.selectedCredential?has_content>value="${auth.selectedCredential}"</#if>/>
                                    <input tabindex="4" class="${properties.kcButtonClass!} ${properties.kcButtonPrimaryClass!} ${properties.kcButtonBlockClass!} ${properties.kcButtonLargeClass!}" name="login" id="kc-login" type="submit" value="${msg("doLogIn")}"/>
                                </div>
                            </form>
                        </#if>
                    </div>
                </div>
                
            </div>
        </div>

    </#if>
    <script>
        // BỌC BẰNG FUNCTION NÀY ĐỂ CÁCH LY BIẾN, TRÁNH LỖI ĐỤNG ĐỘ
        (function() {
            const canvas = document.getElementById('waveCanvas');
            if (!canvas) return; // Chặn lỗi nếu canvas chưa kịp load
            
            const ctx = canvas.getContext('2d');

            let width, height;
            let mouseX = 0;
            let targetMouseX = 0;

            function resize() {
                const pane = document.querySelector('.login-left-pane');
                if (!pane) return;
                width = canvas.width = pane.clientWidth;
                height = canvas.height = pane.clientHeight;
            }
            window.addEventListener('resize', resize);

            window.addEventListener('mousemove', (e) => {
                targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
            });

            const waves = [
                { yOffset: 0.6, amplitude: 40, speed: 0.02, color: 'rgba(255, 255, 255, 0.1)' },
                { yOffset: 0.7, amplitude: 60, speed: 0.015, color: 'rgba(255, 255, 255, 0.15)' },
                { yOffset: 0.8, amplitude: 30, speed: 0.03, color: 'rgba(147, 249, 185, 0.2)' }
            ];

            let time = 0;

            function animate() {
                ctx.clearRect(0, 0, width, height);
                
                mouseX += (targetMouseX - mouseX) * 0.05;
                time += 0.05 + (mouseX * 0.05);

                waves.forEach(wave => {
                    ctx.beginPath();
                    ctx.moveTo(0, height * wave.yOffset);

                    for (let i = 0; i <= width; i += 10) {
                        const dx = i * 0.005;
                        const dy = Math.sin(dx + time * wave.speed) * wave.amplitude 
                                 + Math.cos(dx - time * wave.speed) * (wave.amplitude * mouseX * 0.5);
                        
                        ctx.lineTo(i, height * wave.yOffset + dy);
                    }

                    ctx.lineTo(width, height);
                    ctx.lineTo(0, height);
                    ctx.fillStyle = wave.color;
                    ctx.fill();
                    ctx.closePath();
                });

                requestAnimationFrame(animate);
            }

            setTimeout(() => {
                resize();
                animate();
            }, 100);
            
        })(); // KẾT THÚC FUNCTION BỌC NGOÀI
    </script>
</@layout.registrationLayout>
