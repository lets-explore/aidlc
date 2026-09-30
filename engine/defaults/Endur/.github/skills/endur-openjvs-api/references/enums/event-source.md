# EVENT_SOURCE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum EVENT_SOURCE extends java.lang.Enum< EVENT_SOURCE >`

No class-level description documented.

## Constants

- `EVENT_SOURCE_ACCRUED_INTEREST_PAID`
- `EVENT_SOURCE_ACQUISITION`
- `EVENT_SOURCE_BALANCE`
- `EVENT_SOURCE_CLEAN_PRICE`
- `EVENT_SOURCE_CN_ADJUSTMENT`
- `EVENT_SOURCE_COLL_SUBST_PAYMENT`
- `EVENT_SOURCE_COMPONENT_MARGIN`
- `EVENT_SOURCE_COMPONENT_PAI`
- `EVENT_SOURCE_CONSOLIDATION`
- `EVENT_SOURCE_CONSTITUENT`
- `EVENT_SOURCE_CORPORATE_ACTION`
- `EVENT_SOURCE_CREDIT_EVENT_ACTION`
- `EVENT_SOURCE_DEFAULT`
- `EVENT_SOURCE_DELIVERY_TICKET`
- `EVENT_SOURCE_DELIVERY_TICKET_PPA`
- `EVENT_SOURCE_DEMERGER`
- `EVENT_SOURCE_FORWARD_BALANCE`
- `EVENT_SOURCE_MARGIN`
- `EVENT_SOURCE_MERGER`
- `EVENT_SOURCE_OPTION_PAYOUT`
- `EVENT_SOURCE_OPTION_PAYOUT_PPA`
- `EVENT_SOURCE_OPTION_PAYOUT_TAX`
- `EVENT_SOURCE_OPTION_PAYOUT_TAX_PPA`
- `EVENT_SOURCE_PAI`
- `EVENT_SOURCE_PARCEL`
- `EVENT_SOURCE_PARCEL_COMMODITY`
- `EVENT_SOURCE_PHYSCASH`
- `EVENT_SOURCE_PHYSCASH_PHYS_CCY_DELIVERY`
- `EVENT_SOURCE_PHYSCASH_PPA`
- `EVENT_SOURCE_PHYSCASH_REPO`
- `EVENT_SOURCE_PHYSCASH_TAX`
- `EVENT_SOURCE_PHYSCASH_TAX_PPA`
- `EVENT_SOURCE_PROFILE`
- `EVENT_SOURCE_PROFILE_PHYS_CCY_DELIVERY`
- `EVENT_SOURCE_PROFILE_PPA`
- `EVENT_SOURCE_PROFILE_REPO`
- `EVENT_SOURCE_PROFILE_TAX`
- `EVENT_SOURCE_PROFILE_TAX_PPA`
- `EVENT_SOURCE_REVERSE_SHARE_SPLIT`
- `EVENT_SOURCE_SHARE_DIVIDEND`
- `EVENT_SOURCE_SHARE_SPLIT`
- `EVENT_SOURCE_SPLIT_PAYMENT`
- `EVENT_SOURCE_TRAN_PHYSCASH`
- `EVENT_SOURCE_TRAN_PHYSCASH_PPA`
- `EVENT_SOURCE_TRANSACTION_PAYMENT`
- `EVENT_SOURCE_TRANSACTION_PAYMENT_PPA`
- `EVENT_SOURCE_TRIGGER`
- `NUM_EVENT_SOURCES`

## Constructors

None documented.

## Methods

### `values`

```java
public static EVENT_SOURCE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (EVENT_SOURCE c : EVENT_SOURCE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static EVENT_SOURCE valueOf(java.lang.String name)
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
public static EVENT_SOURCE fromInt(int id)
```

No description documented.

## Source examples

```java
for (EVENT_SOURCE c : EVENT_SOURCE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `EVENT_SOURCE.html`, `EVENT_SOURCE_1.html`
