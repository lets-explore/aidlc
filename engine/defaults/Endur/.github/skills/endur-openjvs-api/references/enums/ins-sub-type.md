# INS_SUB_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_SUB_TYPE extends java.lang.Enum< INS_SUB_TYPE >`

No class-level description documented.

## Constants

- `cash_transaction`
- `cash_transfer`
- `comm_balanced`
- `comm_deal_phys_balance`
- `comm_fee_third_party`
- `comm_fee_third_party_complex`
- `comm_fee_third_party_offset`
- `comm_fee_third_party_offset_complex`
- `comm_imb_election_pricing`
- `comm_imb_exchange_balance`
- `comm_imb_oba`
- `comm_imb_std`
- `comm_imb_zone`
- `comm_no_phys_balance`
- `comm_non_pathed`
- `comm_parcel_phys_balance`
- `comm_pathed`
- `comm_plant_end_use`
- `comm_plant_fractionation`
- `comm_plant_hydrogen_liquefaction`
- `comm_plant_hydrogen_regasification`
- `comm_plant_liquefaction`
- `comm_plant_lng_liquefaction`
- `comm_plant_lng_regasification`
- `comm_plant_regas`
- `comm_product_phys_balance`
- `comm_stor_inj_wth_space`
- `comm_trans_entry_exit_flow`
- `comm_trans_link_interconnect`
- `comm_trans_link_transport`
- `comm_trans_master_ta`
- `comm_trans_transport_path`
- `energy_appi`
- `energy_basis`
- `energy_bullet_cash`
- `energy_bullet_physical`
- `energy_calendar_averaging`
- `energy_cash_daily`
- `energy_cash_monthly`
- `energy_cash_power_1X24`
- `energy_cash_power_2X24`
- `energy_cash_power_5X16`
- `energy_cash_power_5X8`
- `energy_cash_power_5X8_2X24`
- `energy_cash_power_6X16`
- `energy_cash_power_6X8`
- `energy_cash_power_6X8_1X24`
- `energy_cash_power_7X24`
- `energy_cash_power_7X8`
- `energy_cash_power_hourly`
- `energy_cash_transport`
- `energy_contract_for_differences`
- `energy_crude_physical`
- `energy_exchange_averaging`
- `energy_exchange_lookalike`
- `energy_formula_fwd`
- `energy_gas_basis`
- `energy_gas_daily_cash`
- `energy_gp_custom`
- `energy_gp_daily`
- `energy_gp_hourly`
- `energy_gp_monthly`
- `energy_gp_quarterly`
- `energy_gp_swaption`
- `energy_gp_weekly`
- `energy_gp_yearly`
- `energy_half_cycle`
- `energy_penultimate`
- `energy_physical_averaging`
- `energy_weather`
- `energy_weekly`
- `fx_far_leg`
- `fx_far_margin`
- `fx_far_offset`
- `fx_multileg`
- `fx_near_leg`
- `fx_near_margin`
- `fx_near_offset`
- `fx_risk_offset`
- `fx_split1_far_offset`
- `fx_split1_near_offset`
- `fx_split1_risk_offset`
- `fx_split2_far_offset`
- `fx_split2_near_offset`
- `fx_split2_risk_offset`
- `ltp_basis_swap`
- `ltp_basis_swap_limit`
- `ltp_basket`
- `ltp_def_trigger`
- `ltp_efp`
- `ltp_fixed_px`
- `ltp_fixed_swap`
- `ltp_fixed_swap_limit`
- `ltp_floating_average_px`
- `ltp_formula`
- `ltp_index_limit`
- `ltp_storage_injection`
- `ltp_storage_withdrawal`
- `ltp_transport_delivery`
- `ltp_transport_receipt`
- `ltp_trigger_basis`
- `ltp_trigger_fp`
- `ltp_trigger_tbd`
- `metal_option_sub_type`
- `metal_swap_sub_type`
- `metal_swaption_sub_type`
- `power_basket`
- `power_basket_spread`
- `power_basket_switching`
- `power_financial_losses`
- `power_fixed_px`
- `power_index`
- `power_index_flexleg`
- `ts_storage`
- `ts_transport`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_SUB_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_SUB_TYPE c : INS_SUB_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_SUB_TYPE valueOf(java.lang.String name)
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
public static INS_SUB_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_SUB_TYPE c : INS_SUB_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_SUB_TYPE.html`, `INS_SUB_TYPE_1.html`
