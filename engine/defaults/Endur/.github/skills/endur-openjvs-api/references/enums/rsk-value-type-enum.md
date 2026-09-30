# RSK_VALUE_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RSK_VALUE_TYPE_ENUM extends java.lang.Enum< RSK_VALUE_TYPE_ENUM >`

No class-level description documented.

## Constants

- `RSK_VALUE_TYPE_ASSET_TYPE`
- `RSK_VALUE_TYPE_CCY`
- `RSK_VALUE_TYPE_CLEARINGHOUSE_BUNIT`
- `RSK_VALUE_TYPE_CLEARINGHOUSE_LENTITY`
- `RSK_VALUE_TYPE_COMMODITY_GROUP`
- `RSK_VALUE_TYPE_COMMODITY_TYPE`
- `RSK_VALUE_TYPE_COUNTRY_BUNIT`
- `RSK_VALUE_TYPE_COUNTRY_DOMICILE`
- `RSK_VALUE_TYPE_COUNTRY_OPS`
- `RSK_VALUE_TYPE_CREDIT_RATING`
- `RSK_VALUE_TYPE_DB_SOURCE`
- `RSK_VALUE_TYPE_ELECT_CONTROL`
- `RSK_VALUE_TYPE_ELECT_LOCATION`
- `RSK_VALUE_TYPE_ELECT_REGION`
- `RSK_VALUE_TYPE_EXT_BUNIT`
- `RSK_VALUE_TYPE_EXT_LENTITY`
- `RSK_VALUE_TYPE_INDUSTRY_GROUP`
- `RSK_VALUE_TYPE_INS_TYPE`
- `RSK_VALUE_TYPE_INT_BUNIT`
- `RSK_VALUE_TYPE_INT_LENTITY`
- `RSK_VALUE_TYPE_MATURITY_BUCKET`
- `RSK_VALUE_TYPE_NUM`
- `RSK_VALUE_TYPE_OTC_CLEARING_BROKER_BUNIT`
- `RSK_VALUE_TYPE_OTC_CLEARING_BROKER_LENTITY`
- `RSK_VALUE_TYPE_PARTY_AGREEMENT`
- `RSK_VALUE_TYPE_PARTY_GROUP`
- `RSK_VALUE_TYPE_PFOLIO`
- `RSK_VALUE_TYPE_PROJ_INDEX`
- `RSK_VALUE_TYPE_TOOLSET`
- `RSK_VALUE_TYPE_TRADER`
- `RSK_VALUE_TYPE_TRADING_STRATEGY`
- `RSK_VALUE_TYPE_TRAN_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static RSK_VALUE_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RSK_VALUE_TYPE_ENUM c : RSK_VALUE_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RSK_VALUE_TYPE_ENUM valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static RSK_VALUE_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (RSK_VALUE_TYPE_ENUM c : RSK_VALUE_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RSK_VALUE_TYPE_ENUM.html`, `RSK_VALUE_TYPE_ENUM_1.html`
