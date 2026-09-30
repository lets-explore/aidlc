# REGEN_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum REGEN_TYPE extends java.lang.Enum< REGEN_TYPE >`

No class-level description documented.

## Constants

- `REGEN_DEAL_VOLUME`
- `REGEN_FOM_SWING`
- `REGEN_LEGS`
- `REGEN_LOGCFC`
- `REGEN_NONE`
- `REGEN_ODC`
- `REGEN_ODC_EXER_DATE`
- `REGEN_ODC_EXER_DATE_LIST`
- `REGEN_ODC_SECSTRIKE`
- `REGEN_ODC_SIGN_FOR_PDC_NOTNL`
- `REGEN_ODC_STRIKE`
- `REGEN_PDC`
- `REGEN_PDC_ACCT_DATE`
- `REGEN_PDC_AUX`
- `REGEN_PDC_CAP_FLOOR_DATA`
- `REGEN_PDC_DATESEQ`
- `REGEN_PDC_IDX_MULT`
- `REGEN_PDC_NOTNL`
- `REGEN_PDC_NOTNL_SIGN`
- `REGEN_PDC_PARCELS`
- `REGEN_PDC_PAYMENT_CALCULATOR`
- `REGEN_PDC_PAYOUT_AMOUNT`
- `REGEN_PDC_PRESERVE_NOTNL`
- `REGEN_PDC_PRICING_VOL_ACTIVE`
- `REGEN_PDC_PYMT_DATE`
- `REGEN_PDC_RATE`
- `REGEN_PDC_SPD`
- `REGEN_PDC_VOLUME`
- `REGEN_PHYCFC`
- `REGEN_PHYCFC_ASSET_SWAP`
- `REGEN_PHYCFC_NOTNL_XCH`
- `REGEN_PRICER`
- `REGEN_RRDC`
- `REGEN_RRDC_NO_PDC`
- `REGEN_RRDC_NOTNL`
- `REGEN_RRDC_PYMT_DATE`
- `REGEN_RRDC_PYMT_DATE_DEFER`
- `REGEN_RRDC_RESET_SPD`

## Constructors

None documented.

## Methods

### `values`

```java
public static REGEN_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (REGEN_TYPE c : REGEN_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static REGEN_TYPE valueOf(java.lang.String name)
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
public static REGEN_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (REGEN_TYPE c : REGEN_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `REGEN_TYPE.html`, `REGEN_TYPE_1.html`
