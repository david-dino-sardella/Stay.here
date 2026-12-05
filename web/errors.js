(function(){
  if(window.friendlyError) return;
  const RULES = [
    [/contact_required/i, 'Please add an email address or a phone number so we can find your card.'],
    [/members_business_phone_key|phone.*(already|duplicate)/i, 'This phone number is already registered with this business. Use "Insert card code" to open the existing card, or ask the staff to find it.'],
    [/members_business_email_key|email.*(already|duplicate)/i, 'This email address is already registered with this business.'],
    [/visits_card_day_seq_key/i, 'This visit could not be saved. Please try again.'],
    [/visits_source_check/i, 'This visit could not be saved. Please try again.'],
    [/pin.*(already|duplicate|unique|in use)|(staff|admin).*pin.*key|duplicate key.*pin/i, 'This PIN is already in use. Please choose a different one.'],
    [/slug.*key|businesses_slug/i, 'A business with this name or link already exists. Please choose a different one.'],
    [/duplicate key value|unique constraint/i, 'This already exists. Please use a different value.'],
    [/violates check constraint/i, 'One of the values is not allowed. Please check the fields and try again.'],
    [/violates foreign key constraint/i, 'This item is linked to other data and cannot be changed right now.'],
    [/null value in column|violates not-null/i, 'Please fill in all the required fields.'],
    [/invalid input syntax/i, 'One of the values is not in the right format. Please check and try again.'],
    [/row-level security|permission denied|not authorized|not authorised/i, 'You do not have permission to do this.'],
    [/failed to fetch|networkerror|network request failed|load failed/i, 'No connection. Please check your internet and try again.'],
    [/timeout|timed out|statement timeout/i, 'This is taking too long. Please try again.'],
    [/function .* does not exist|could not find the function|schema cache/i, 'Something is not set up correctly yet. Please contact support.'],
    [/jwt|token.*expired/i, 'Your session has expired. Please sign in again.']
  ];
  window.friendlyError = function(msg){
    const t = String(msg == null ? '' : msg);
    for(const [re, out] of RULES){ if(re.test(t)) return out; }
    return null;
  };
  function fix(el){
    const t = (el.textContent || '').trim();
    if(!t) return;
    const f = window.friendlyError(t);
    if(f && f !== t) el.textContent = f;
  }
  function scan(){ document.querySelectorAll('.banner.err,.error,.toast').forEach(fix); }
  function start(){ scan(); new MutationObserver(scan).observe(document.body, {childList:true, subtree:true, characterData:true}); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
