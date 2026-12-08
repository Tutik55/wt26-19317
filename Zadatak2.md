# Zadatak 2 – GET zahtjev prema TMDB API-u

## 1. Registracija i autentifikacija

Registrovao sam se na The Movie Database (TMDB), odabrao besplatni Developer Plan i dobio API ključ za korištenje web servisa. Ključ se prosljeđuje kroz parametar `api_key`. Stvarna vrijednost ključa nije navedena iz sigurnosnih razloga.

## 2. URL i parametri zahtjeva

Prema [dokumentaciji API-ja za pretragu filmova](https://developer.themoviedb.org/reference/search-movie), koristi se HTTP metoda GET i endpoint:

```http
https://api.themoviedb.org/3/search/movie
```

Parametri pripremljeni za pretragu:

| Parametar | Vrijednost | Značenje |
|---|---|---|
| api_key | `{{TMDB_API_KEY}}` | Autentifikacija klijenta |
| query | Inception | Naziv filma koji se pretražuje |
| language | en-US | Jezik rezultata |
| page | 1 | Broj stranice rezultata |
| include_adult | false | Isključivanje sadržaja za odrasle |

Za ovaj način autentifikacije potrebni su API ključ i parametar `query`; ostali navedeni parametri su opcionalni. Zahtjev je poslan putem Postmana, bez tijela zahtjeva (Body: none), uz autentifikaciju kroz URL.

## 3. Odgovor servera

Server je uspješno vratio rezultate pretrage, među kojima je film Inception (ID: 27205).

### 3.1. Zaglavlja odgovora

| Zaglavlje | Dobijena vrijednost | Značenje |
|---|---|---|
| `:status` | 200 | HTTP/2 pseudozaglavlje sa statusnim kodom. |
| Content-Type | application/json;charset=utf-8 | JSON format i UTF-8 kodiranje znakova. |
| Date | Tue, 08 Dec 2026 23:29:10 GMT | Datum i vrijeme generisanja odgovora. |
| Content-Encoding | gzip | Kompresija sadržaja. |
| Server | openresty | Serverski softver koji je poslužio odgovor. |
| X-Gateway-Cache-Status | MISS | Odgovor nije pronađen u kešu pristupnog servera. |
| ETag | W/"f9ed33..." | Slabi identifikator verzije sadržaja za validaciju keša. |
| Cache-Control | public, max-age=15242 | Dozvoljava zajedničko keširanje; period svježine je 15242 sekunde. |
| X-Memc | HIT | Ukazuje na pronalazak podataka u internom kešu. |
| X-Memc-Key | Interni ključ | Identifikator keširanih podataka. |
| X-Memc-Expires | 15242 | Vjerovatno preostalo vrijeme važenja internog keša u sekundama. |
| X-Az | us-east-1c | Oznaka zone dostupnosti infrastrukture. |
| X-Task-Id | 6acb7033... | Interni identifikator zadatka ili instance. |
| Vary | accept-encoding, Origin | Keširane verzije odgovora mogu zavisiti od ovih zaglavlja zahtjeva. |
| X-Cache | Miss from cloudfront | Odgovor nije pronađen u CloudFront kešu. |
| Via | 1.1 ...cloudfront... | Označava posrednički server kroz koji je odgovor prošao. |
| X-Amz-Cf-Pop | ZAG51-P2 | Oznaka CloudFront mrežne lokacije. |
| Alt-Svc | h3=":443"; ma=86400 | Oglašava alternativni HTTP/3 servis na portu 443 tokom 86400 sekundi. |
| X-Amz-Cf-Id | Jedinstveni identifikator | Identifikator zahtjeva u CloudFront infrastrukturi. |

Napomena: Dugačke vrijednosti koje nisu potpuno vidljive na screenshotovima skraćene su. Značenja nestandardnih internih zaglavlja predstavljaju tumačenje njihovih naziva i vrijednosti.

### 3.2. Statusni kod

**200 OK** – zahtjev je uspješno obrađen i server je vratio rezultate pretrage.

### 3.3. Vrijeme odgovora

**170 ms (0,17 s)** – vrijeme odgovora prema mjerenju Postmana.

### 3.4. Tip sadržaja

`Content-Type: application/json;charset=utf-8`

Server je vratio JSON podatke kodirane pomoću UTF-8. Prikazana veličina odgovora u Postmanu iznosi **3.74 KB**.

## 4. Screenshotovi

![GET zahtjev i tijelo odgovora](screenshots/response-body.png)

![Zaglavlja odgovora – prvi dio](screenshots/response-headers-1.png)

![Zaglavlja odgovora – drugi dio](screenshots/response-headers-2.png)

## Zaključak

Pomoću Postmana uspješno je izvršen GET zahtjev prema TMDB API-u. Analizirani su statusni kod, vrijeme odgovora, tip sadržaja i zaglavlja odgovora servera.
